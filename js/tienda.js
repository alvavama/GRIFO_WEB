/* =========================================================
   TIENDA: lista de packs, buscador y filtros
   Necesita jQuery, AOS, js/api.js (FILTROS, normalizarBusqueda) y js/packs.js
   ========================================================= */
const TIPOS = ["alcohol", "amargor", "color", "maridaje"];

let estado = leerEstado(); // { q, alcohol, amargor, color, maridaje }
let controlador = null; // permite cancelar la petición en curso
let espera = null; // temporizador del buscador

/* ---------- Estado <-> URL ---------- */
function leerEstado() {
  const params = new URLSearchParams(location.search);
  const leido = { q: params.get("q") || "" };
  TIPOS.forEach((tipo) => {
    const valor = params.get(tipo);
    leido[tipo] = Object.hasOwn(FILTROS[tipo], valor) ? valor : ""; // ignora valores inventados
  });
  return leido;
}

function guardarEstado() {
  const params = new URLSearchParams();
  if (estado.q.trim()) params.set("q", estado.q.trim());
  TIPOS.forEach((tipo) => {
    if (estado[tipo]) params.set(tipo, estado[tipo]);
  });
  const consulta = params.toString();
  history.replaceState(null, "", location.pathname + (consulta ? `?${consulta}` : ""));
}

/* ---------- Petición a la API ---------- */
// Pide solo las cervezas de los packs que están en la API y cumplen los filtros elegidos
function construirURL() {
  const ids = idsDeLaAPI(PACKS);
  const params = new URLSearchParams({ page: 1, per_page: POR_PAGINA, ids: ids.join(",") });
  TIPOS.forEach((tipo) => {
    Object.entries(FILTROS[tipo][estado[tipo]] || {}).forEach(([clave, valor]) =>
      params.set(clave, valor),
    );
  });
  return `${API}/beers?${params}`;
}

// Las cervezas que no están en la API se filtran aquí, con los mismos tramos
function cumpleFiltros(cerveza) {
  const { abv_gt = -1, abv_lt = Infinity } = FILTROS.alcohol[estado.alcohol] || {};
  const enTramo = (tipo) =>
    !estado[tipo] || Object.keys(FILTROS[tipo])[tramoOficial(cerveza[tipo])] === estado[tipo];
  return (
    cerveza.abv > abv_gt &&
    cerveza.abv < abv_lt &&
    enTramo("amargor") &&
    enTramo("color") &&
    (!estado.maridaje || cerveza.platos.includes(estado.maridaje))
  );
}

// Busca en el nombre del pack y en el de sus cervezas, sin distinguir tildes ni mayúsculas
function buscarPorNombre(pack) {
  const contiene = ({ nombre }) =>
    normalizarBusqueda(nombre).toLowerCase().includes(normalizarBusqueda(estado.q).toLowerCase());
  return contiene(pack) ? pack.cervezas : pack.cervezas.filter(contiene);
}

// Un pack sale si alguna de las cervezas que coinciden con la búsqueda cumple todos los filtros
async function pedirPacks() {
  if (controlador) controlador.abort(); // cancela la petición anterior si sigue en curso
  // Sin filtros no hace falta la API: los nombres están en packs.js
  if (!TIPOS.some((tipo) => estado[tipo])) {
    return PACKS.filter((pack) => buscarPorNombre(pack).length);
  }

  controlador = new AbortController();
  const respuesta = await fetch(construirURL(), { signal: controlador.signal });
  if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
  const encontradas = new Set((await respuesta.json()).map((cerveza) => cerveza.id));
  Object.entries(CERVEZAS_OFICIALES).forEach(([id, cerveza]) => {
    if (cumpleFiltros(cerveza)) encontradas.add(id);
  });
  return PACKS.filter((pack) => buscarPorNombre(pack).some((cerveza) => encontradas.has(cerveza.id)));
}

/* ---------- Aparición al bajar (AOS) ---------- */
// Sin la librería, o si la persona prefiere menos movimiento, los packs salen sin animar
const ANIMAR = window.AOS && !matchMedia("(prefers-reduced-motion: reduce)").matches;
if (ANIMAR) AOS.init({ duration: 800, easing: "ease-out-cubic", once: false }); // once: se repite al subir y volver a bajar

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
  return $('<article class="pack">').attr("data-aos", ANIMAR ? "fade-up" : null).append(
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
    if (ANIMAR) AOS.refreshHard(); // los packs acaban de crearse: AOS tiene que volver a buscarlos
    mostrarEstado(packs.length ? null : "vacio");
  } catch (error) {
    if (error.name === "AbortError") return; // la ha sustituido otra petición
    mostrarEstado("error");
  }
}

/* ---------- Filtros y buscador ---------- */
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
  if (estado.q.trim()) elegidas.unshift(`«${estado.q.trim()}»`);
  $("#seleccion-texto").text(elegidas.join(" · "));
  $("#seleccion").prop("hidden", elegidas.length === 0);
}

function aplicarCambios() {
  clearTimeout(espera);
  guardarEstado();
  marcarFiltros();
  cargarPacks();
}

// Sube un elemento de la portada para que los resultados queden a la vista
function subirHasta(selector) {
  const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  $(selector)[0].scrollIntoView({ behavior: suave ? "smooth" : "auto" });
}

function buscar() {
  aplicarCambios();
  if (estado.q.trim()) subirHasta(".buscador");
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
  subirHasta(".filtros");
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

// El buscador espera 400 ms desde la última tecla
$("#buscador").on("input", function () {
  estado.q = this.value;
  clearTimeout(espera);
  espera = setTimeout(buscar, 400);
});
$("#form-buscador").on("submit", function (evento) {
  evento.preventDefault();
  buscar();
});

$(".quitar-filtros").on("click", function () {
  estado.q = "";
  $("#buscador").val("");
  TIPOS.forEach((tipo) => (estado[tipo] = ""));
  aplicarCambios();
});
$("#reintentar").on("click", cargarPacks);

/* ---------- Desliza ---------- */
const DURACION_DESLIZA = 950; // milisegundos que tarda en bajar hasta los packs

$(".portada-tienda__desliza").on("click", function (evento) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return; // salto normal del enlace
  evento.preventDefault();
  const destino = $("#packs-tienda").offset().top - $(".cabecera").outerHeight();
  $("html")
    .stop()
    .animate({ scrollTop: destino }, DURACION_DESLIZA, "swing", () => {
      location.hash = "packs-tienda"; // el teclado sigue desde los packs
    });
});
// Si la persona mueve la página durante la bajada, manda ella
$(window).on("wheel touchstart keydown mousedown", () => $("html").stop());

/* ---------- Inicio ---------- */
$("#buscador").val(estado.q);
marcarFiltros();
cargarPacks();
