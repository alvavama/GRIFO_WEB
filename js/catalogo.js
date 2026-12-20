const tiposfiltro = ["alcohol", "amargor", "color", "maridaje"];
const tarjetasmosaico = 12;

let estado = leerestado();
let pagina = 1;
let controlador = null;
let espera = null;

/* FILTROS EN LA URL */
function leerestado() {
  const params = new URLSearchParams(location.search);
  const leido = { q: params.get("q") || "" };
  tiposfiltro.forEach((tipo) => {
    const valor = params.get(tipo);
    leido[tipo] = Object.hasOwn(listafiltros[tipo], valor) ? valor : "";
  });
  return leido;
}

function guardarestado() {
  const params = new URLSearchParams();
  Object.entries(estado).forEach(([clave, valor]) => {
    if (valor.trim()) params.set(clave, valor.trim());
  });
  const consulta = params.toString();
  history.replaceState(
    null,
    "",
    location.pathname + (consulta ? `?${consulta}` : ""),
  );
}

/* BRIEF: PETICIÓN A LA API CON FETCH (LISTADO) */
function crearurl(estado, pagina) {
  const params = new URLSearchParams({ page: pagina, per_page: porpagina });
  const busqueda = limpiartexto(estado.q || "");
  if (busqueda) params.set("beer_name", busqueda);
  for (const tipo of tiposfiltro) {
    const opcion = listafiltros[tipo][estado[tipo]];
    if (opcion) {
      for (const [clave, valor] of Object.entries(opcion))
        params.set(clave, valor);
    }
  }
  return `${api}/beers?${params}`;
}

async function pedircervezas(estado, pagina) {
  if (controlador) controlador.abort();
  controlador = new AbortController();
  const respuesta = await fetch(crearurl(estado, pagina), {
    signal: controlador.signal,
  });
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  return respuesta.json();
}

/* PINTAR LAS TARJETAS */
/* BRIEF: ESTADOS DE CARGA, ERROR Y SIN RESULTADOS */
function mostrarestado(nombre) {
  $(".estado").prop("hidden", true);
  if (nombre) $(`#estado${nombre}`).prop("hidden", false);
}

function creartarjeta(cerveza) {
  return $('<a class="tarjeta">')
    .attr("href", `cerveza.html?id=${cerveza.id}`)
    .append(
      $('<span class="fototarjeta">').append(
        crearimagen(cerveza).attr("loading", "lazy"),
      ),
      $('<span class="nombretarjeta" lang="en">').text(cerveza.name),
      $('<span class="datostarjeta">').text(textoetiqueta(cerveza)),
      $('<span class="hovertarjeta" aria-hidden="true">').text("DESCÚBREME"),
    );
}

function pintartarjetas(cervezas) {
  const $rejilla = $("#rejilla");
  let $mosaico = $rejilla.children().last();
  cervezas.forEach((cerveza) => {
    if (
      !$mosaico.length ||
      $mosaico.children().length === tarjetasmosaico
    ) {
      $mosaico = $('<div class="mosaico">').appendTo($rejilla);
    }
    $mosaico.append(creartarjeta(cerveza));
  });
}

async function cargarpagina(numero) {
  const $cargarmas = $("#cargarmas");
  pagina = numero;

  if (pagina === 1) {
    $("#rejilla").empty();
    $cargarmas.prop("hidden", true);
    mostrarestado("cargando");
  } else {
    mostrarestado(null);
    $cargarmas.prop({ hidden: false, disabled: true }).text("Cargando…");
  }

  try {
    const cervezas = await pedircervezas(estado, pagina);
    pintartarjetas(cervezas);
    mostrarestado(pagina === 1 && cervezas.length === 0 ? "vacio" : null);
    $cargarmas
      .prop({ hidden: cervezas.length < porpagina, disabled: false })
      .text("Cargar más");
  } catch (error) {
    if (error.name === "AbortError") return;
    $cargarmas.prop("hidden", true);
    mostrarestado("error");
  }
}

/* BRIEF: BUSCADOR Y FILTROS CON JQUERY (CADA CAMBIO HACE UNA NUEVA PETICIÓN) */
function marcarfiltros() {
  const elegidas = [];
  $(".opcion").each(function () {
    const $opcion = $(this);
    const activa = estado[$opcion.data("tipo")] === $opcion.data("valor");
    $opcion.attr("aria-pressed", String(activa));
    if (activa) elegidas.push($opcion.data("nombre"));
  });
  tiposfiltro.forEach((tipo) => {
    $(`.filtro[data-filtro="${tipo}"]`).toggleClass(
      "filtroactivo",
      Boolean(estado[tipo]),
    );
  });
  if (estado.q.trim()) elegidas.unshift(`«${estado.q.trim()}»`);
  $("#selecciontexto").text(elegidas.join(" · "));
  $("#seleccion").prop("hidden", elegidas.length === 0);
}

function aplicarcambios() {
  clearTimeout(espera);
  guardarestado();
  marcarfiltros();
  cargarpagina(1);
}

function quitarfiltros() {
  estado = { q: "", alcohol: "", amargor: "", color: "", maridaje: "" };
  $("#buscador").val("");
  aplicarcambios();
}

function abrirfiltro($filtro) {
  $(".filtro").each(function () {
    const abrir = Boolean($filtro) && $filtro.is(this);
    $(this)
      .toggleClass("filtroabierto", abrir)
      .find(".botonfiltro")
      .attr("aria-expanded", String(abrir));
  });
}

$(".botonfiltro").on("click", function () {
  const $filtro = $(this).closest(".filtro");
  abrirfiltro($filtro.hasClass("filtroabierto") ? null : $filtro);
});

$(".opcion").on("click", function () {
  const tipo = $(this).data("tipo");
  const valor = $(this).data("valor");
  estado[tipo] = estado[tipo] === valor ? "" : valor;
  $(this).closest(".filtro").find(".botonfiltro").trigger("focus");
  abrirfiltro(null);
  aplicarcambios();
});

$(document).on("click", function (evento) {
  if (!$(evento.target).closest(".filtro").length) abrirfiltro(null);
});
$(document).on("keydown", function (evento) {
  const $abierto = $(".filtroabierto");
  if (evento.key !== "Escape" || !$abierto.length) return;
  abrirfiltro(null);
  $abierto.find(".botonfiltro").trigger("focus");
});

$("#buscador").on("input", function () {
  estado.q = this.value;
  clearTimeout(espera);
  espera = setTimeout(aplicarcambios, 400);
});
$("#formbuscador").on("submit", function (evento) {
  evento.preventDefault();
  aplicarcambios();
});

$(".quitarfiltros").on("click", quitarfiltros);
$("#reintentar").on("click", () => cargarpagina(pagina));
/* BRIEF: CARGAR MÁS (NUEVA PETICIÓN A LA API) */
$("#cargarmas").on("click", () => cargarpagina(pagina + 1));

/* INICIO */
$("#buscador").val(estado.q);
marcarfiltros();
cargarpagina(1);
