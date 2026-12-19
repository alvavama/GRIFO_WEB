/* =========================================================
   PACKS: datos, precios, carrito y detalle de un pack
   Lo usan tienda.html y pack.html. Necesita jQuery, js/api.js
   y, en pack.html, js/traducciones.js
   1. Packs y precios   2. Carrito   3. Detalle
   ========================================================= */

/* =============== 1. PACKS Y PRECIOS =============== */

/* PunkAPI no tiene packs ni precios: se escriben aquí.
   - precio: en euros
   - cervezas: latas del pack. "id" es la cerveza de PunkAPI de la que salen las
     características. Si BrewDog no la tiene en la API, es la más parecida.
   - recorte: posición horizontal de la lata dentro de su imagen (medida de Figma)
   - personalizable: muestra el botón "Personaliza tu packaging" */
const PACKS = [
  {
    id: "alcohol-free-mix-pack",
    nombre: "Alcohol Free Mix Pack",
    latas: 8,
    precio: 17.9,
    descripcion: "Las mismas ganas, sin alcohol. Cuatro AF de BrewDog, dos latas de cada, para quien conduce, entrena o simplemente no le apetece.",
    imagen: "assets/img/tienda/alcohol-free-mix-pack.png",
    caja: true,
    personalizable: true,
    cervezas: [
      { nombre: "Wingman AF", cantidad: 2, id: 32 },
      { nombre: "Hazy Jane AF", cantidad: 2, id: 32 },
      { nombre: "Punk AF", cantidad: 2, id: 32 },
      { nombre: "Lost AF", cantidad: 2, id: 32 },
    ],
  },
  {
    id: "mix-pack",
    nombre: "Mix Pack",
    latas: 10,
    precio: 21.9,
    descripcion: "Cinco clásicos de BrewDog, dos latas de cada, para empezar sin pensarlo mucho y descubrir cuál es la tuya.",
    imagen: "assets/img/tienda/mix-pack.png",
    caja: true,
    personalizable: true,
    cervezas: [
      { nombre: "Wingman", cantidad: 2, id: 329 },
      { nombre: "Hazy Jane", cantidad: 2, id: 268 },
      { nombre: "Punk IPA", cantidad: 2, id: 2 },
      { nombre: "Elvis Juice", cantidad: 2, id: 211 },
      { nombre: "Hazy Jane Tropical", cantidad: 2, id: 297 },
    ],
  },
  {
    id: "wingman",
    nombre: "Wingman",
    latas: 6,
    precio: 12.9,
    descripcion: "Seis latas de Session IPA: ligera, jugosa y fácil de beber. La copiloto perfecta para cualquier plan.",
    imagen: "assets/img/tienda/wingman.png",
    recorte: "48.7%",
    cervezas: [{ nombre: "Wingman", cantidad: 6, id: 329 }],
  },
  {
    id: "punk-ipa",
    nombre: "Punk IPA",
    latas: 6,
    precio: 12.9,
    descripcion: "Seis latas de la IPA que lo empezó todo: tropical, lupulada y con el amargor justo.",
    imagen: "assets/img/tienda/punk-ipa.png",
    recorte: "45.2%",
    cervezas: [{ nombre: "Punk IPA", cantidad: 6, id: 2 }],
  },
  {
    id: "double-hazy-jane",
    nombre: "Double Hazy Jane",
    latas: 6,
    precio: 15.9,
    descripcion: "Seis latas de New England IPA turbia y con más de todo: más fruta, más cuerpo y más fuerza.",
    imagen: "assets/img/tienda/double-hazy.png",
    recorte: "47.5%",
    cervezas: [{ nombre: "Double Hazy Jane", cantidad: 6, id: 268 }],
  },
  {
    id: "cold-beer",
    nombre: "Cold Beer",
    latas: 6,
    precio: 10.9,
    descripcion: "Seis latas de lager fría, limpia y sin complicaciones. Hace justo lo que dice la lata.",
    imagen: "assets/img/tienda/cold-beer.png",
    recorte: "50%",
    cervezas: [{ nombre: "Cold Beer", cantidad: 6, id: 165 }],
  },
  {
    id: "lost-lager",
    nombre: "Lost Lager",
    latas: 6,
    precio: 11.9,
    descripcion: "Seis latas de pilsner con dry hopping: crujiente, cítrica y muy refrescante.",
    imagen: "assets/img/tienda/lost-lager.png",
    recorte: "51.2%",
    cervezas: [{ nombre: "Lost Lager", cantidad: 6, id: 366 }],
  },
  {
    id: "black-heart",
    nombre: "Black Heart",
    latas: 6,
    precio: 13.9,
    descripcion: "Seis latas de stout negra, cremosa y tostada, con notas de café y chocolate.",
    imagen: "assets/img/tienda/black-heart.png",
    recorte: "47.8%",
    cervezas: [{ nombre: "Black Heart", cantidad: 6, id: 215 }],
  },
  {
    id: "wingman-af",
    nombre: "Wingman Alcohol Free",
    latas: 6,
    precio: 11.9,
    descripcion: "Seis latas de Session IPA sin alcohol. Todo el lúpulo de la Wingman, cero excusas.",
    imagen: "assets/img/tienda/wingman-af.png",
    recorte: "49.8%",
    cervezas: [{ nombre: "Wingman AF", cantidad: 6, id: 32 }],
  },
];

// 12.9 -> "12,90 €"
function formatoPrecio(euros) {
  return `${euros.toFixed(2).replace(".", ",")} €`;
}

// Caja del pack, o sus 6 latas en dos filas de tres
function crearImagenPack(pack) {
  if (pack.caja) {
    return $(`<span class="pack-foto pack-foto--caja pack-foto--${pack.id}">`).append(
      $("<img>").attr({
        src: pack.imagen,
        alt: `Caja ${pack.nombre} de BrewDog con ${pack.latas} latas`,
      }),
    );
  }
  const $latas = $(`<span class="pack-foto pack-foto--latas pack-foto--${pack.id}">`);
  for (let i = 0; i < pack.latas; i++) {
    // Solo la primera lata lleva texto alternativo, para no repetirlo seis veces
    $("<img>")
      .attr({ src: pack.imagen, alt: i === 0 ? `Seis latas de ${pack.nombre} de BrewDog` : "" })
      .css("object-position", `${pack.recorte} 50%`)
      .appendTo($latas);
  }
  return $latas;
}

/* =============== 2. CARRITO ===============
   Se guarda en localStorage, clave "carrito":
   [{ id, nombre, precio, cantidad, imagen }] */
function leerCarrito() {
  try {
    const carrito = JSON.parse(localStorage.getItem("carrito"));
    return Array.isArray(carrito) ? carrito : [];
  } catch (error) {
    return [];
  }
}

function anadirAlCarrito(pack, cantidad) {
  const carrito = leerCarrito();
  const linea = carrito.find((producto) => producto.id === pack.id);
  if (linea) linea.cantidad += cantidad;
  else {
    carrito.push({
      id: pack.id,
      nombre: pack.nombre,
      precio: pack.precio,
      cantidad,
      imagen: pack.imagen,
    });
  }
  try {
    localStorage.setItem("carrito", JSON.stringify(carrito));
    avisar(`Añadido al carrito: ${cantidad} × ${pack.nombre}`);
  } catch (error) {
    avisar("No se ha podido guardar en el carrito");
  }
}

let esperaAviso = null;
function avisar(texto) {
  clearTimeout(esperaAviso);
  $("#aviso").text(texto).addClass("aviso--visible");
  esperaAviso = setTimeout(() => $("#aviso").removeClass("aviso--visible"), 3000);
}

/* =============== 3. DETALLE (pack.html) =============== */
const CANTIDAD_MAXIMA = 20;
const pack = PACKS.find((p) => p.id === new URLSearchParams(location.search).get("id"));
const datos = {}; // cervezas de la API, por id
let cantidad = 1;

/* ---------- Líneas de características ----------
   "limites" separa los tramos, que ocupan todos lo mismo en la línea.
   Amargor, alcohol y color usan los mismos tramos que los filtros */
const LINEAS = [
  {
    titulo: "Amargor",
    campo: "ibu",
    texto: (valor) => `${valor} IBU`,
    limites: [0, 24.5, 49.5, 79.5, 120],
    tramos: ["Poco amarga", "Equilibrada", "Amarga", "Muy amarga"],
  },
  {
    titulo: "Intensidad de alcohol",
    campo: "abv",
    texto: formatoGrados,
    limites: [0, 4.55, 6.05, 8.05, 10.05, 15],
    tramos: ["Suave", "Ligera", "Media", "Fuerte", "Muy fuerte"],
  },
  {
    titulo: "Color",
    campo: "ebc",
    texto: (valor) => `${valor} EBC`,
    limites: [0, 15.5, 39.5, 79.5, 200],
    tramos: ["Rubia", "Ámbar", "Tostada", "Negra"],
    degradado: true,
  },
  {
    titulo: "Cuerpo",
    campo: "target_fg", // densidad final: cuanto más alta, más densa
    texto: (valor) => `densidad ${valor}`,
    limites: [1003, 1007.5, 1011.5, 1015.5, 1020],
    tramos: ["Ligero", "Medio", "Con cuerpo", "Denso"],
  },
];

// Valor -> { tramo, porcentaje } dentro de la línea
function situar(valor, limites) {
  const total = limites.length - 1;
  const acotado = Math.min(Math.max(valor, limites[0]), limites[total]);
  let tramo = 0;
  while (tramo < total - 1 && acotado >= limites[tramo + 1]) tramo++;
  const dentro = (acotado - limites[tramo]) / (limites[tramo + 1] - limites[tramo]);
  return { tramo, porcentaje: ((tramo + dentro) / total) * 100 };
}

function crearLinea(linea, cerveza) {
  const valor = cerveza[linea.campo];
  const $linea = $('<div class="linea">');
  const $titulo = $('<h3 class="linea__titulo">').text(linea.titulo);
  if (valor === null || valor === undefined) {
    return $linea.append($titulo.append(" ", $("<span>").text("Sin datos")));
  }

  const { tramo, porcentaje } = situar(valor, linea.limites);
  $titulo.append(" ", $("<span>").text(`${linea.tramos[tramo]} · ${linea.texto(valor)}`));
  const $tramos = $('<div class="linea__tramos" aria-hidden="true">').append(
    linea.tramos.map((nombre, i) =>
      $("<span>").text(nombre).toggleClass("linea__tramo--activo", i === tramo),
    ),
  );
  const $barra = $('<div class="linea__barra" aria-hidden="true">')
    .toggleClass("linea__barra--color", Boolean(linea.degradado))
    .append($('<span class="linea__punto">').css("left", `${porcentaje}%`));
  return $linea.append($titulo, $tramos, $barra);
}

/* ---------- Información de la cerveza ---------- */
// La API solo da los textos en inglés: se usan los de js/traducciones.js
function traducir(cerveza) {
  const textos = TRADUCCIONES[cerveza.id];
  if (!textos) return { ...cerveza, idioma: "en" };
  return {
    ...cerveza,
    idioma: "es",
    tagline: textos.eslogan,
    description: textos.descripcion,
    food_pairing: textos.maridaje,
  };
}

function textoIngredientes(lista) {
  const nombres = nombresUnicos(lista).map((n) => INGREDIENTES_ES[n.trim()] || n.trim());
  return [...new Set(nombres)].join(", ") || "Sin datos";
}

function pintarCerveza(id) {
  const cerveza = datos[id];
  const { malt, hops, yeast } = cerveza.ingredients;
  $("#cerveza-etiqueta").text(textoEtiqueta(cerveza));
  $("#cerveza-eslogan").text(cerveza.tagline);
  $("#cerveza-descripcion").text(cerveza.description);
  $("#cerveza-eslogan, #cerveza-descripcion, #cerveza-maridaje").attr("lang", cerveza.idioma);
  $("#cerveza-maridaje").empty().append(cerveza.food_pairing.map((plato) => $("<li>").text(plato)));
  $("#cerveza-maltas").text(textoIngredientes(malt));
  $("#cerveza-lupulos").text(textoIngredientes(hops));
  $("#cerveza-levadura").text(yeast || "Sin datos");
  $("#lineas").empty().append(LINEAS.map((linea) => crearLinea(linea, cerveza)));
  $(".selector__boton").each(function () {
    $(this).attr("aria-pressed", String($(this).data("id") === id));
  });
}

// Los mix packs tienen un botón por cerveza. Si todas comparten los mismos datos, no hace falta
function pintarSelector() {
  const distintas = new Set(pack.cervezas.map((cerveza) => cerveza.id));
  if (distintas.size < 2) return;
  $("#selector-botones").append(
    pack.cervezas.map((cerveza) =>
      $('<button class="selector__boton" type="button" lang="en">')
        .text(cerveza.nombre)
        .data("id", cerveza.id)
        .on("click", () => pintarCerveza(cerveza.id)),
    ),
  );
  $("#selector").prop("hidden", false);
}

/* ---------- Petición a la API ---------- */
// 'cargando', 'error' o 'cerveza'
function mostrarCerveza(nombre) {
  $("#estado-cargando, #estado-error, #cerveza").prop("hidden", true);
  $(nombre === "cerveza" ? "#cerveza" : `#estado-${nombre}`).prop("hidden", false);
}

async function cargarCervezas() {
  const ids = [...new Set(pack.cervezas.map((cerveza) => cerveza.id))];
  mostrarCerveza("cargando");
  try {
    const params = new URLSearchParams({ page: 1, per_page: POR_PAGINA, ids: ids.join(",") });
    const respuesta = await fetch(`${API}/beers?${params}`);
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    (await respuesta.json()).forEach((cerveza) => (datos[cerveza.id] = traducir(cerveza)));
    pintarSelector();
    pintarCerveza(ids[0]);
    mostrarCerveza("cerveza");
  } catch (error) {
    mostrarCerveza("error");
  }
}

/* ---------- Compra ---------- */
function cambiarCantidad(nueva) {
  cantidad = Math.min(Math.max(nueva, 1), CANTIDAD_MAXIMA);
  $("#cantidad").text(cantidad);
  $("#total").text(formatoPrecio(pack.precio * cantidad));
  $("#menos").prop("disabled", cantidad === 1);
  $("#mas").prop("disabled", cantidad === CANTIDAD_MAXIMA);
}

function pintarPack() {
  document.title = `${pack.nombre} | Tienda GRIFO × BrewDog`;
  $("#pack-imagen").append(crearImagenPack(pack));
  $("#pack-nombre").text(pack.nombre);
  $("#pack-descripcion").text(pack.descripcion);
  $("#pack-precio").text(formatoPrecio(pack.precio));
  $("#pack-contenido").append(
    pack.cervezas.map((cerveza) =>
      $("<li>").append(
        $("<strong>").text(`${cerveza.cantidad} × `),
        $('<span lang="en">').text(cerveza.nombre),
      ),
    ),
  );
  $("#personaliza").prop("hidden", !pack.personalizable);
  cambiarCantidad(1);
}

// Solo en pack.html
if (pack && $("#detalle").length) {
  $("#menos").on("click", () => cambiarCantidad(cantidad - 1));
  $("#mas").on("click", () => cambiarCantidad(cantidad + 1));
  $("#comprar").on("click", () => anadirAlCarrito(pack, cantidad));
  $("#reintentar").on("click", cargarCervezas);
  pintarPack();
  $("#detalle").prop("hidden", false);
  cargarCervezas();
} else {
  $("#estado-no-encontrado").prop("hidden", false);
}

// Volver: si venimos de la tienda, página anterior (conserva los filtros)
$("#volver").on("click", function (evento) {
  if (document.referrer.includes("tienda.html")) {
    evento.preventDefault();
    history.back();
  }
});
