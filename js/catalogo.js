/* =========================================================
   CATÁLOGO: buscador, filtros, rejilla y «Cargar más»
   Necesita jQuery y js/api.js
   ========================================================= */
const TIPOS = ['alcohol', 'amargor', 'color', 'maridaje'];
const TARJETAS_POR_MOSAICO = 12; // el mosaico de Figma se repite cada 12 tarjetas

let estado = leerEstado(); // { q, alcohol, amargor, color, maridaje }
let pagina = 1;            // última página pedida
let controlador = null;    // permite cancelar la petición en curso
let espera = null;         // temporizador del buscador

/* ---------- Estado <-> URL ---------- */
function leerEstado() {
  const params = new URLSearchParams(location.search);
  const leido = { q: params.get('q') || '' };
  TIPOS.forEach(tipo => {
    const valor = params.get(tipo);
    leido[tipo] = Object.hasOwn(FILTROS[tipo], valor) ? valor : ''; // ignora valores inventados
  });
  return leido;
}

function guardarEstado() {
  const params = new URLSearchParams();
  Object.entries(estado).forEach(([clave, valor]) => {
    if (valor.trim()) params.set(clave, valor.trim());
  });
  const consulta = params.toString();
  history.replaceState(null, '', location.pathname + (consulta ? `?${consulta}` : ''));
}

/* ---------- Petición a la API ---------- */
function construirURL(estado, pagina) {
  const params = new URLSearchParams({ page: pagina, per_page: POR_PAGINA });
  const busqueda = normalizarBusqueda(estado.q || '');
  if (busqueda) params.set('beer_name', busqueda);
  for (const tipo of TIPOS) {
    const opcion = FILTROS[tipo][estado[tipo]];
    if (opcion) {
      for (const [clave, valor] of Object.entries(opcion)) params.set(clave, valor);
    }
  }
  return `${API}/beers?${params}`;
}

async function pedirCervezas(estado, pagina) {
  if (controlador) controlador.abort(); // cancela la petición anterior si sigue en curso
  controlador = new AbortController();
  const respuesta = await fetch(construirURL(estado, pagina), { signal: controlador.signal });
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  return respuesta.json(); // siempre un array
}

/* ---------- Pintar ---------- */
// Muestra solo uno de los estados ('cargando', 'vacio', 'error') o ninguno
function mostrarEstado(nombre) {
  $('.estado').prop('hidden', true);
  if (nombre) $(`#estado-${nombre}`).prop('hidden', false);
}

function crearTarjeta(cerveza) {
  return $('<a class="tarjeta">')
    .attr('href', `cerveza.html?id=${cerveza.id}`)
    .append(
      $('<span class="tarjeta__imagen">').append(crearImagen(cerveza).attr('loading', 'lazy')),
      $('<span class="tarjeta__nombre" lang="en">').text(cerveza.name),
      $('<span class="tarjeta__etiqueta">').text(textoEtiqueta(cerveza)),
      $('<span class="tarjeta__hover" aria-hidden="true">').text('DESCÚBREME')
    );
}

// Añade las tarjetas rellenando mosaicos de 12
function pintarTarjetas(cervezas) {
  const $rejilla = $('#rejilla');
  let $mosaico = $rejilla.children().last();
  cervezas.forEach(cerveza => {
    if (!$mosaico.length || $mosaico.children().length === TARJETAS_POR_MOSAICO) {
      $mosaico = $('<div class="mosaico">').appendTo($rejilla);
    }
    $mosaico.append(crearTarjeta(cerveza));
  });
}

async function cargarPagina(numero) {
  const $cargarMas = $('#cargar-mas');
  pagina = numero;

  if (pagina === 1) {
    $('#rejilla').empty();
    $cargarMas.prop('hidden', true);
    mostrarEstado('cargando');
  } else {
    mostrarEstado(null);
    $cargarMas.prop({ hidden: false, disabled: true }).text('Cargando…');
  }

  try {
    const cervezas = await pedirCervezas(estado, pagina);
    pintarTarjetas(cervezas);
    mostrarEstado(pagina === 1 && cervezas.length === 0 ? 'vacio' : null);
    // 30 cervezas: puede haber más. Menos de 30: es el final de la lista
    $cargarMas.prop({ hidden: cervezas.length < POR_PAGINA, disabled: false }).text('Cargar más');
  } catch (error) {
    if (error.name === 'AbortError') return; // la ha sustituido otra petición
    $cargarMas.prop('hidden', true);
    mostrarEstado('error');
  }
}

/* ---------- Filtros y buscador ---------- */
// Marca en pantalla las opciones del estado actual
function marcarFiltros() {
  const elegidas = [];
  $('.opcion').each(function () {
    const $opcion = $(this);
    const activa = estado[$opcion.data('tipo')] === $opcion.data('valor');
    $opcion.attr('aria-pressed', String(activa));
    if (activa) elegidas.push($opcion.data('nombre'));
  });
  TIPOS.forEach(tipo => {
    $(`.filtro[data-filtro="${tipo}"]`).toggleClass('filtro--activo', Boolean(estado[tipo]));
  });
  if (estado.q.trim()) elegidas.unshift(`«${estado.q.trim()}»`);
  $('#seleccion-texto').text(elegidas.join(' · '));
  $('#seleccion').prop('hidden', elegidas.length === 0);
}

function aplicarCambios() {
  clearTimeout(espera);
  guardarEstado();
  marcarFiltros();
  cargarPagina(1);
}

function quitarFiltros() {
  estado = { q: '', alcohol: '', amargor: '', color: '', maridaje: '' };
  $('#buscador').val('');
  aplicarCambios();
}

// Abre un desplegable y cierra los demás. Sin argumento, los cierra todos
function abrirFiltro($filtro) {
  $('.filtro').each(function () {
    const abrir = Boolean($filtro) && $filtro.is(this);
    $(this).toggleClass('filtro--abierto', abrir)
      .find('.filtro__boton').attr('aria-expanded', String(abrir));
  });
}

$('.filtro__boton').on('click', function () {
  const $filtro = $(this).closest('.filtro');
  abrirFiltro($filtro.hasClass('filtro--abierto') ? null : $filtro);
});

// Una opción por filtro. Pulsar la que ya está elegida la quita
$('.opcion').on('click', function () {
  const tipo = $(this).data('tipo');
  const valor = $(this).data('valor');
  estado[tipo] = estado[tipo] === valor ? '' : valor;
  $(this).closest('.filtro').find('.filtro__boton').trigger('focus');
  abrirFiltro(null);
  aplicarCambios();
});

// Clic fuera o Escape: se cierra el desplegable
$(document).on('click', function (evento) {
  if (!$(evento.target).closest('.filtro').length) abrirFiltro(null);
});
$(document).on('keydown', function (evento) {
  const $abierto = $('.filtro--abierto');
  if (evento.key !== 'Escape' || !$abierto.length) return;
  abrirFiltro(null);
  $abierto.find('.filtro__boton').trigger('focus');
});

// El buscador espera 400 ms desde la última tecla
$('#buscador').on('input', function () {
  estado.q = this.value;
  clearTimeout(espera);
  espera = setTimeout(aplicarCambios, 400);
});
$('#form-buscador').on('submit', function (evento) {
  evento.preventDefault();
  aplicarCambios();
});

$('.quitar-filtros').on('click', quitarFiltros);
$('#reintentar').on('click', () => cargarPagina(pagina)); // repite la misma petición
$('#cargar-mas').on('click', () => cargarPagina(pagina + 1));

/* ---------- Inicio ---------- */
$('#buscador').val(estado.q);
marcarFiltros();
cargarPagina(1);
