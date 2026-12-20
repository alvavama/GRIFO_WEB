const tiposfiltro = ["alcohol", "amargor", "color", "maridaje"];

let estado = leerestado();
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
  if (estado.q.trim()) params.set("q", estado.q.trim());
  tiposfiltro.forEach((tipo) => {
    if (estado[tipo]) params.set(tipo, estado[tipo]);
  });
  const consulta = params.toString();
  history.replaceState(null, "", location.pathname + (consulta ? `?${consulta}` : ""));
}

/* BRIEF: PETICIÓN A LA API CON FETCH (AL FILTRAR) */
function crearurl() {
  const ids = idsapi(listapacks);
  const params = new URLSearchParams({ page: 1, per_page: porpagina, ids: ids.join(",") });
  tiposfiltro.forEach((tipo) => {
    Object.entries(listafiltros[tipo][estado[tipo]] || {}).forEach(([clave, valor]) =>
      params.set(clave, valor),
    );
  });
  return `${api}/beers?${params}`;
}

function cumplefiltros(cerveza) {
  const { abv_gt = -1, abv_lt = Infinity } = listafiltros.alcohol[estado.alcohol] || {};
  const entramo = (tipo) =>
    !estado[tipo] || Object.keys(listafiltros[tipo])[tramooficial(cerveza[tipo])] === estado[tipo];
  return (
    cerveza.abv > abv_gt &&
    cerveza.abv < abv_lt &&
    entramo("amargor") &&
    entramo("color") &&
    (!estado.maridaje || cerveza.platos.includes(estado.maridaje))
  );
}

function buscarpornombre(pack) {
  const contiene = ({ nombre }) =>
    limpiartexto(nombre).toLowerCase().includes(limpiartexto(estado.q).toLowerCase());
  return contiene(pack) ? pack.cervezas : pack.cervezas.filter(contiene);
}

async function pedirpacks() {
  if (controlador) controlador.abort();
  if (!tiposfiltro.some((tipo) => estado[tipo])) {
    return listapacks.filter((pack) => buscarpornombre(pack).length);
  }

  controlador = new AbortController();
  const respuesta = await fetch(crearurl(), { signal: controlador.signal });
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  const encontradas = new Set((await respuesta.json()).map((cerveza) => cerveza.id));
  Object.entries(otrascervezas).forEach(([id, cerveza]) => {
    if (cumplefiltros(cerveza)) encontradas.add(id);
  });
  return listapacks.filter((pack) => buscarpornombre(pack).some((cerveza) => encontradas.has(cerveza.id)));
}

/* BRIEF: LIBRERÍA AOS (ANIMACIONES AL BAJAR) */
const animar = Boolean(window.AOS);
if (animar) AOS.init({ duration: 800, easing: "ease-out-cubic", once: false });

/* PINTAR LOS PACKS */
/* BRIEF: ESTADOS DE CARGA, ERROR Y SIN RESULTADOS */
function mostrarestado(nombre) {
  $(".estado").prop("hidden", true);
  if (nombre) $(`#estado${nombre}`).prop("hidden", false);
}

function crearpack(pack) {
  const url = `pack.html?id=${pack.id}`;
  const $info = $('<div class="infopack">').append(
    $('<h2 class="nombrepack" lang="en">').append($("<a>").attr("href", url).text(pack.nombre)),
    $('<p class="datospack">').text(`${pack.latas} latas · ${formatoprecio(pack.precio)}`),
    $('<button class="botontienda" type="button">')
      .text("AÑADE AL CARRITO")
      .attr("aria-label", `Añade al carrito ${pack.nombre}`)
      .on("click", () => anadiralcarrito(pack, 1)),
  );
  if (pack.personalizable) {
    $info.append(
      $('<a class="botontienda botonnegro" href="custom.html">').text("PERSONALIZA TU PACKAGING"),
    );
  }
  return $('<article class="pack">').attr("data-aos", animar ? "fade-up" : null).append(
    $('<a class="fototienda" tabindex="-1" aria-hidden="true">')
      .attr("href", url)
      .append(crearimagenpack(pack)),
    $info,
  );
}

async function cargarpacks() {
  const $packs = $("#packs");
  $packs.empty();
  mostrarestado("cargando");
  try {
    const packs = await pedirpacks();
    $packs.empty().append(packs.map(crearpack));
    if (animar) AOS.refreshHard();
    mostrarestado(packs.length ? null : "vacio");
  } catch (error) {
    if (error.name === "AbortError") return;
    mostrarestado("error");
  }
}

/* BRIEF: BUSCADOR Y FILTROS CON JQUERY (CADA FILTRO HACE UNA NUEVA PETICIÓN) */
function marcarfiltros() {
  const elegidas = [];
  $(".opcion").each(function () {
    const $opcion = $(this);
    const activa = estado[$opcion.data("tipo")] === $opcion.data("valor");
    $opcion.attr("aria-pressed", String(activa));
    if (activa) elegidas.push($opcion.data("nombre"));
  });
  tiposfiltro.forEach((tipo) => {
    $(`.filtro[data-filtro="${tipo}"]`).toggleClass("filtroactivo", Boolean(estado[tipo]));
  });
  if (estado.q.trim()) elegidas.unshift(`«${estado.q.trim()}»`);
  $("#selecciontexto").text(elegidas.join(" · "));
  $("#seleccion").prop("hidden", elegidas.length === 0);
}

function aplicarcambios() {
  clearTimeout(espera);
  guardarestado();
  marcarfiltros();
  cargarpacks();
}

function subirhasta(selector) {
  $(selector)[0].scrollIntoView({ behavior: "smooth" });
}

function buscar() {
  aplicarcambios();
  if (estado.q.trim()) subirhasta(".buscador");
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
  subirhasta(".filtros");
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
  espera = setTimeout(buscar, 400);
});
$("#formbuscador").on("submit", function (evento) {
  evento.preventDefault();
  buscar();
});

$(".quitarfiltros").on("click", function () {
  estado.q = "";
  $("#buscador").val("");
  tiposfiltro.forEach((tipo) => (estado[tipo] = ""));
  aplicarcambios();
});
$("#reintentar").on("click", cargarpacks);

/* INICIO */
$("#buscador").val(estado.q);
marcarfiltros();
cargarpacks();
