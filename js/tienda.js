/* =========================================================
   TIENDA: lista de packs y filtros
   Necesita jQuery, js/api.js (FILTROS) y js/packs.js
   ========================================================= */
const TIPOS = ["alcohol", "amargor", "color", "maridaje"];

let estado = leerEstado(); // { alcohol, amargor, color, maridaje }
let controlador = null; // permite cancelar la petición en curso

/* ---------- Estado <-> URL ---------- */
function leerEstado() {
  const params = new URLSearchParams(location.search);
  const leido = {};
  TIPOS.forEach((tipo) => {
    const valor = params.get(tipo);
    leido[tipo] = Object.hasOwn(FILTROS[tipo], valor) ? valor : ""; // ignora valores inventados
  });
  return leido;
}

function guardarEstado() {
  const params = new URLSearchParams();
  TIPOS.forEach((tipo) => {
    if (estado[tipo]) params.set(tipo, estado[tipo]);
  });
  const consulta = params.toString();
  history.replaceState(null, "", location.pathname + (consulta ? `?${consulta}` : ""));
}

/* ---------- Petición a la API ---------- */
// Pide solo las cervezas de los packs ("ids") que cumplen los filtros elegidos
function construirURL() {
  const ids = [...new Set(PACKS.flatMap((pack) => pack.cervezas.map((cerveza) => cerveza.id)))];
  const params = new URLSearchParams({ page: 1, per_page: POR_PAGINA, ids: ids.join(",") });
  TIPOS.forEach((tipo) => {
    Object.entries(FILTROS[tipo][estado[tipo]] || {}).forEach(([clave, valor]) =>
      params.set(clave, valor),
    );
  });
  return `${API}/beers?${params}`;
}

// Un pack sale si alguna de sus cervezas cumple todos los filtros
async function pedirPacks() {
  if (controlador) controlador.abort(); // cancela la petición anterior si sigue en curso
  if (!TIPOS.some((tipo) => estado[tipo])) return PACKS; // sin filtros, salen todos

  controlador = new AbortController();
  const respuesta = await fetch(construirURL(), { signal: controlador.signal });
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  const encontradas = new Set((await respuesta.json()).map((cerveza) => cerveza.id));
  return PACKS.filter((pack) => pack.cervezas.some((cerveza) => encontradas.has(cerveza.id)));
}

/* ---------- Pintar ---------- */
// Muestra solo uno de los estados ('cargando', 'vacio', 'error') o ninguno
function mostrarEstado(nombre) {
  $(".estado").prop("hidden", true);
  if (nombre) $(`#estado-${nombre}`).prop("hidden", false);
}

function crearPack(pack) {
  const url = `pack.html?id=${pack.id}`;
  const $info = $('<div class="pack__info">').append(
    $('<h2 class="pack__nombre" lang="en">').append($("<a>").attr("href", url).text(pack.nombre)),
    $('<p class="pack__datos">').text(`${pack.latas} latas · ${formatoPrecio(pack.precio)}`),
    $('<button class="boton-pack" type="button">')
      .text("AÑADE AL CARRITO")
      .attr("aria-label", `Añade al carrito ${pack.nombre}`)
      .on("click", () => anadirAlCarrito(pack, 1)),
  );
  if (pack.personalizable) {
    $info.append(
      $('<a class="boton-pack boton-pack--negro" href="custom.html">').text("PERSONALIZA TU PACKAGING"),
    );
  }
  // La foto repite el enlace del nombre: se oculta al teclado y a los lectores de pantalla
  return $('<article class="pack">').append(
    $('<a class="pack__imagen" tabindex="-1" aria-hidden="true">')
      .attr("href", url)
      .append(crearImagenPack(pack)),
    $info,
  );
}

async function cargarPacks() {
  const $packs = $("#packs");
  $packs.empty();
  mostrarEstado("cargando");
  try {
    const packs = await pedirPacks();
    $packs.empty().append(packs.map(crearPack));
    mostrarEstado(packs.length ? null : "vacio");
  } catch (error) {
    if (error.name === "AbortError") return; // la ha sustituido otra petición
    mostrarEstado("error");
  }
}

/* ---------- Filtros ---------- */
function marcarFiltros() {
  const elegidas = [];
  $(".opcion").each(function () {
    const $opcion = $(this);
    const activa = estado[$opcion.data("tipo")] === $opcion.data("valor");
    $opcion.attr("aria-pressed", String(activa));
    if (activa) elegidas.push($opcion.data("nombre"));
  });
  TIPOS.forEach((tipo) => {
    $(`.filtro[data-filtro="${tipo}"]`).toggleClass("filtro--activo", Boolean(estado[tipo]));
  });
  $("#seleccion-texto").text(elegidas.join(" · "));
  $("#seleccion").prop("hidden", elegidas.length === 0);
}

function aplicarCambios() {
  guardarEstado();
  marcarFiltros();
  cargarPacks();
}

// Abre un desplegable y cierra los demás. Sin argumento, los cierra todos
function abrirFiltro($filtro) {
  $(".filtro").each(function () {
    const abrir = Boolean($filtro) && $filtro.is(this);
    $(this)
      .toggleClass("filtro--abierto", abrir)
      .find(".filtro__boton")
      .attr("aria-expanded", String(abrir));
  });
}

$(".filtro__boton").on("click", function () {
  const $filtro = $(this).closest(".filtro");
  abrirFiltro($filtro.hasClass("filtro--abierto") ? null : $filtro);
});

// Una opción por filtro. Pulsar la que ya está elegida la quita
$(".opcion").on("click", function () {
  const tipo = $(this).data("tipo");
  const valor = $(this).data("valor");
  estado[tipo] = estado[tipo] === valor ? "" : valor;
  $(this).closest(".filtro").find(".filtro__boton").trigger("focus");
  abrirFiltro(null);
  aplicarCambios();
  // Deja los filtros arriba y los resultados a la vista
  const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  $(".filtros")[0].scrollIntoView({ behavior: suave ? "smooth" : "auto" });
});

// Clic fuera o Escape: se cierra el desplegable
$(document).on("click", function (evento) {
  if (!$(evento.target).closest(".filtro").length) abrirFiltro(null);
});
$(document).on("keydown", function (evento) {
  const $abierto = $(".filtro--abierto");
  if (evento.key !== "Escape" || !$abierto.length) return;
  abrirFiltro(null);
  $abierto.find(".filtro__boton").trigger("focus");
});

$(".quitar-filtros").on("click", function () {
  TIPOS.forEach((tipo) => (estado[tipo] = ""));
  aplicarCambios();
});
$("#reintentar").on("click", cargarPacks);

/* ---------- Inicio ---------- */
marcarFiltros();
cargarPacks();
