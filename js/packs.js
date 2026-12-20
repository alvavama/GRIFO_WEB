/* =========================================================
   PACKS: datos, precios, carrito y detalle de un pack
   Lo usan tienda.html y pack.html. Necesita jQuery, js/api.js
   y, en pack.html, js/traducciones.js
   1. Packs y precios   2. Carrito   3. Detalle
   ========================================================= */

/* =============== 1. PACKS Y PRECIOS =============== */

/* PunkAPI no tiene packs ni precios: se escriben aquí.
   - precio: en euros
   - cervezas: latas del pack. Si "id" es un número, sus datos salen de PunkAPI.
     Si es un texto, no está en la API y salen de CERVEZAS_OFICIALES.
   - imagen: foto del pack entero. Sale directamente de la carpeta IMAGENES: si se
     cambia allí con el mismo nombre, cambia en la web
   - personalizable: muestra el botón "Personaliza tu packaging" */
const PACKS = [
  {
    id: "alcohol-free-mix-pack",
    nombre: "Alcohol Free Mix Pack",
    latas: 8,
    precio: 17.9,
    descripcion: "Las mismas ganas, sin alcohol. Cuatro AF de BrewDog, dos latas de cada, para quien conduce, entrena o simplemente no le apetece.",
    imagen: "IMAGENES/PACK SIN ALCOHOL.png",
    caja: true,
    personalizable: true,
    cervezas: [
      { nombre: "Wingman AF", cantidad: 2, id: "wingman-af" },
      { nombre: "Hazy Jane AF", cantidad: 2, id: "hazy-jane-af" },
      { nombre: "Punk AF", cantidad: 2, id: "punk-af" },
      { nombre: "Lost AF", cantidad: 2, id: "lost-af" },
    ],
  },
  {
    id: "mix-pack",
    nombre: "Mix Pack",
    latas: 10,
    precio: 21.9,
    descripcion: "Cinco clásicos de BrewDog, dos latas de cada, para empezar sin pensarlo mucho y descubrir cuál es la tuya.",
    imagen: "IMAGENES/PACK CON ALCOHOL.png",
    caja: true,
    personalizable: true,
    cervezas: [
      { nombre: "Wingman", cantidad: 2, id: "wingman" },
      { nombre: "Hazy Jane", cantidad: 2, id: 268 },
      { nombre: "Punk IPA", cantidad: 2, id: 2 },
      { nombre: "Elvis Juice", cantidad: 2, id: 211 },
      { nombre: "Hazy Jane Tropical", cantidad: 2, id: "hazy-jane-tropical" },
    ],
  },
  {
    id: "wingman",
    nombre: "Wingman",
    latas: 6,
    precio: 12.9,
    descripcion: "Seis latas de Session IPA: ligera, jugosa y fácil de beber. La copiloto perfecta para cualquier plan.",
    imagen: "IMAGENES/Wingman_Grande PACK.png",
    cervezas: [{ nombre: "Wingman", cantidad: 6, id: "wingman" }],
  },
  {
    id: "punk-ipa",
    nombre: "Punk IPA",
    latas: 6,
    precio: 12.9,
    descripcion: "Seis latas de la IPA que lo empezó todo: tropical, lupulada y con el amargor justo.",
    imagen: "IMAGENES/PUNK IPA PACK.png",
    cervezas: [{ nombre: "Punk IPA", cantidad: 6, id: 2 }],
  },
  {
    id: "double-hazy-jane",
    nombre: "Double Hazy Jane",
    latas: 6,
    precio: 15.9,
    descripcion: "Seis latas de New England IPA turbia y con más de todo: más fruta, más cuerpo y más fuerza.",
    imagen: "IMAGENES/DOBLE HAZE PACK.png",
    cervezas: [{ nombre: "Double Hazy Jane", cantidad: 6, id: "double-hazy-jane" }],
  },
  {
    id: "cold-beer",
    nombre: "Cold Beer",
    latas: 6,
    precio: 10.9,
    descripcion: "Seis latas de lager fría, limpia y sin complicaciones. Hace justo lo que dice la lata.",
    imagen: "IMAGENES/Cold_Beer PACK.png",
    cervezas: [{ nombre: "Cold Beer", cantidad: 6, id: "cold-beer" }],
  },
  {
    id: "jack-hammer",
    nombre: "Jack Hammer",
    latas: 6,
    precio: 14.9,
    descripcion: "Seis latas de IPA implacable: resinosa, cítrica y muy amarga. Solo para amantes del lúpulo.",
    imagen: "IMAGENES/JACK HAMMER PACK.png",
    cervezas: [{ nombre: "Jack Hammer", cantidad: 6, id: 90 }],
  },
  {
    id: "hoppy-christmas",
    nombre: "Hoppy Christmas",
    latas: 6,
    precio: 13.9,
    descripcion: "Seis latas de IPA festiva con piña, cítricos y papaya. La Navidad, con más lúpulo y menos turrón.",
    imagen: "IMAGENES/HOPPY CHRISTMAS PACK.png",
    cervezas: [{ nombre: "Hoppy Christmas", cantidad: 6, id: 99 }],
  },
  {
    id: "electric-india",
    nombre: "Electric India",
    latas: 6,
    precio: 13.9,
    descripcion: "Seis latas de saison lupulada, especiada y afrutada, con pimienta y miel de brezo.",
    imagen: "IMAGENES/electric indian PACK.png",
    cervezas: [{ nombre: "Electric India", cantidad: 6, id: 120 }],
  },
  {
    id: "lost-lager",
    nombre: "Lost Lager",
    latas: 6,
    precio: 11.9,
    descripcion: "Seis latas de pilsner con dry hopping: crujiente, cítrica y muy refrescante.",
    imagen: "IMAGENES/LOST LAGER PACK.png",
    cervezas: [{ nombre: "Lost Lager", cantidad: 6, id: 366 }],
  },
  {
    id: "black-heart",
    nombre: "Black Heart",
    latas: 6,
    precio: 13.9,
    descripcion: "Seis latas de stout negra, cremosa y tostada, con notas de café y chocolate.",
    imagen: "IMAGENES/BLACK HEART PACK.png",
    cervezas: [{ nombre: "Black Heart", cantidad: 6, id: "black-heart" }],
  },
  {
    id: "wingman-af",
    nombre: "Wingman Alcohol Free",
    latas: 6,
    precio: 11.9,
    descripcion: "Seis latas de Session IPA sin alcohol. Todo el lúpulo de la Wingman, cero excusas.",
    imagen: "IMAGENES/WINGMAN ALCOHOL FREE.png",
    cervezas: [{ nombre: "Wingman AF", cantidad: 6, id: "wingman-af" }],
  },
];

/* Cervezas que no están en PunkAPI. Datos de sus fichas en brewdog.com/products:
   - abv, lupulos, maltas e ingredientes (la lista de la lata)
   - amargor, malta y color: posición de 0 a 100 en los gráficos de la ficha
   El maridaje es propuesta nuestra, porque BrewDog no lo publica. "platos" usa
   los mismos valores que el filtro de Maridaje */
const CERVEZAS_OFICIALES = {
  wingman: {
    abv: 4.3,
    amargor: 40,
    malta: 30,
    color: 10,
    eslogan: "Session IPA.",
    descripcion: "Una Session IPA suave y refrescante, con fruta tropical madura, un punto de pino y un aroma cítrico muy marcado. Su graduación moderada la hace fácil de beber.",
    maridaje: ["Tacos de pollo con lima", "Hamburguesa de ternera con queso", "Patatas bravas"],
    platos: ["pollo", "carne-roja", "queso", "picante"],
    lupulos: "Ahtanum, Chinook, Citra, HBC 692, Mosaic, Simcoe",
    maltas: "Pale Ale",
    ingredientes: "agua, malta de cebada, lúpulo y levadura",
  },
  "wingman-af": {
    abv: 0.5,
    amargor: 40,
    malta: 40,
    color: 9,
    eslogan: "Session IPA sin alcohol.",
    descripcion: "La versión sin alcohol de la Wingman. Conserva el carácter de la Session IPA original, con un toque de melocotón y piña.",
    maridaje: ["Alitas de pollo picantes", "Ensalada de mango y aguacate"],
    platos: ["pollo", "picante", "ensaladas"],
    lupulos: "Citra, Mosaic, Talus (HBC 692)",
    maltas: "Munich clara, Cara, trigo malteado, avena malteada",
    ingredientes: "agua, lactosa (leche), malta de cebada, malta de trigo, levadura, lúpulo, avena malteada, ácido láctico y aroma de melocotón y piña",
  },
  "hazy-jane-af": {
    abv: 0.5,
    amargor: 40,
    malta: 40,
    eslogan: "New England IPA sin alcohol.",
    descripcion: "Una IPA turbia y muy jugosa, sin alcohol. Mezcla fruta tropical con notas herbales, y la avena y el trigo le dan una textura suave.",
    maridaje: ["Poke de salmón", "Ensalada de queso de cabra"],
    platos: ["pescado", "ensaladas", "queso"],
    lupulos: "Citra, Mosaic, Simcoe",
    maltas: "Munich clara, avena malteada, Crystal media, trigo",
    ingredientes: "agua, lactosa (leche), malta de cebada, lúpulo, levadura, avena, trigo y ácido láctico",
  },
  "punk-af": {
    abv: 0.5,
    amargor: 40,
    malta: 60,
    color: 20,
    eslogan: "IPA sin alcohol.",
    descripcion: "La Punk IPA de siempre, pero sin alcohol: fruta tropical jugosa, notas de hierba y pino y una buena base de malta.",
    maridaje: ["Tacos de pollo picantes", "Hamburguesa de ternera"],
    platos: ["pollo", "picante", "carne-roja"],
    lupulos: "Ahtanum, Cascade, Chinook, Citra, Hüll Melon, Mosaic, Nelson Sauvin, Simcoe",
    maltas: "Cara, copos de avena, Munich, trigo",
    ingredientes: "agua, lactosa (leche), malta de cebada, lúpulo, levadura, malta de trigo, avena malteada y ácido láctico (E270)",
  },
  "lost-af": {
    abv: 0.5,
    amargor: 40,
    malta: 60,
    color: 10,
    eslogan: "Lager sin alcohol.",
    descripcion: "La Lost Lager convertida en una lager sin alcohol, ligera y refrescante, con notas cítricas y herbales sobre una malta que recuerda a la galleta.",
    maridaje: ["Pescado frito con limón", "Ensalada César con pollo"],
    platos: ["pescado", "pollo", "ensaladas"],
    lupulos: "Cascade",
    maltas: "Munich clara, Cara, avena malteada",
    ingredientes: "agua, lactosa (leche), malta de cebada, levadura, lúpulo, avena malteada y ácido láctico (E270)",
  },
  "hazy-jane-tropical": {
    abv: 5,
    amargor: 40,
    malta: 50,
    color: 15,
    eslogan: "Hazy IPA con maracuyá y mango.",
    descripcion: "La Hazy Jane en versión tropical: maracuyá y mango por delante, con notas de fruta de hueso y frutos rojos. Sin filtrar, con avena y trigo para que resulte más suave.",
    maridaje: ["Curry de gambas con coco", "Cerdo a la barbacoa con piña", "Tarta de queso con mango"],
    platos: ["pescado", "picante", "cerdo", "queso", "postres"],
    lupulos: "Cascade, Simcoe",
    maltas: "Pale Ale, dextrina, trigo torrefactado, avena malteada",
    ingredientes: "agua, malta de cebada, lactosa (leche), trigo torrefactado, avena malteada, levadura, lúpulo y aromas naturales de maracuyá y mango",
  },
  "double-hazy-jane": {
    abv: 7.2,
    amargor: 40,
    malta: 50,
    color: 30,
    eslogan: "New England Double IPA.",
    descripcion: "Una New England Double IPA sin filtrar, turbia y muy suave gracias a la avena y el trigo. El dry hopping le da piña, mango y un toque de lima, con poco amargor.",
    maridaje: ["Costillas de cerdo a la barbacoa", "Curry picante de pollo", "Queso azul"],
    platos: ["cerdo", "pollo", "picante", "queso"],
    lupulos: "Amarillo, Hallertauer Blanc, Magnum, Mandarina Bavaria",
    maltas: "Carafa, Crystal, Pale, centeno",
    ingredientes: "agua, malta de cebada, trigo torrefactado, avena malteada, lúpulo y levadura",
  },
  "cold-beer": {
    abv: 3.4,
    amargor: 30,
    malta: 60,
    color: 10,
    eslogan: "Lager sin gluten.",
    descripcion: "Una lager sin gluten, limpia y ligera, con un sutil sabor a limón. De baja graduación, pensada para refrescar.",
    maridaje: ["Calamares a la romana", "Ensalada de pollo a la plancha"],
    platos: ["pescado", "pollo", "ensaladas"],
    lupulos: "Loral",
    maltas: "Munich clara, Pale Ale",
    ingredientes: "agua, malta de cebada, levadura y lúpulo",
  },
  "black-heart": {
    abv: 4.1,
    amargor: 40,
    malta: 90,
    color: 99,
    eslogan: "Stout del siglo XXI.",
    descripcion: "Una stout negra y cremosa en la que las maltas chocolate y Crystal extraoscura aportan capas de café tostado y cacao.",
    maridaje: ["Estofado de ternera", "Queso cheddar curado", "Brownie de chocolate"],
    platos: ["carne-roja", "queso", "chocolate", "postres"],
    lupulos: "Simcoe",
    maltas: "Chocolate, Crystal extraoscura, Munich clara, Pale Ale, cebada tostada",
    ingredientes: "agua, malta de cebada, levadura, lúpulo y nitrógeno",
  },
};

// 0-100 -> tramo de 0 a 3 (poco amarga... muy amarga, rubia... negra)
function tramoOficial(porcentaje) {
  return Math.min(Math.floor(porcentaje / 25), 3);
}

// Ids de las cervezas de unos packs que hay que pedir a la API, sin repetir
function idsDeLaAPI(packs) {
  const ids = packs.flatMap((pack) => pack.cervezas.map((cerveza) => cerveza.id));
  return [...new Set(ids.filter(Number.isInteger))];
}

// 12.9 -> "12,90 €"
function formatoPrecio(euros) {
  return `${euros.toFixed(2).replace(".", ",")} €`;
}

function crearImagenPack(pack) {
  const alt = pack.caja
    ? `Caja ${pack.nombre} de BrewDog con ${pack.latas} latas`
    : `Seis latas de ${pack.nombre} de BrewDog`;
  return $(`<span class="pack-foto pack-foto--${pack.id}">`)
    .toggleClass("pack-foto--seis", !pack.caja)
    .append($("<img>").attr({ src: pack.imagen, alt }));
}

/* =============== 2. CARRITO ===============
   Se guarda en sessionStorage, clave "carrito":
   [{ id, nombre, precio, cantidad, imagen }]
   Dura mientras se navega por la web: al recargar o cerrar la pestaña, empieza vacío */
const CANTIDAD_MAXIMA = 10; // unidades de cada pack que se pueden comprar

if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  sessionStorage.removeItem("carrito");
}

function leerCarrito() {
  try {
    const carrito = JSON.parse(sessionStorage.getItem("carrito"));
    return Array.isArray(carrito) ? carrito : [];
  } catch (error) {
    return [];
  }
}

function anadirAlCarrito(pack, cantidad) {
  const carrito = leerCarrito();
  const linea = carrito.find((producto) => producto.id === pack.id);
  // Si con lo que ya hay se pasa del máximo, añade solo lo que cabe
  const hueco = CANTIDAD_MAXIMA - (linea ? linea.cantidad : 0);
  if (hueco <= 0) {
    avisar(`Ya tienes el máximo de ${CANTIDAD_MAXIMA} × ${pack.nombre}`);
    return;
  }
  const anadidos = Math.min(cantidad, hueco);
  if (linea) linea.cantidad += anadidos;
  else {
    carrito.push({
      id: pack.id,
      nombre: pack.nombre,
      precio: pack.precio,
      cantidad: anadidos,
      imagen: pack.imagen,
    });
  }
  try {
    sessionStorage.setItem("carrito", JSON.stringify(carrito));
    pintarCesta(true);
    const tope = anadidos < cantidad ? ` (máximo ${CANTIDAD_MAXIMA})` : "";
    avisar(`Añadido al carrito: ${anadidos} × ${pack.nombre}${tope}`);
  } catch (error) {
    avisar("No se ha podido guardar en el carrito");
  }
}

// Cesta de abajo a la izquierda: suma las unidades de todos los packs
function pintarCesta(conSalto) {
  const total = leerCarrito().reduce((suma, linea) => suma + linea.cantidad, 0);
  $("#cesta-cantidad").text(total);
  const $cesta = $("#cesta").toggleClass("cesta--visible", total > 0).removeClass("cesta--salto");
  if (conSalto && $cesta.length) {
    $cesta[0].offsetWidth; // obliga a repetir la animación aunque se pulse seguido
    $cesta.addClass("cesta--salto");
  }
}
// Al cargar la página y también al volver con el botón "atrás"
$(window).on("pageshow", () => pintarCesta(false));

let esperaAviso = null;
function avisar(texto) {
  clearTimeout(esperaAviso);
  $("#aviso").text(texto).addClass("aviso--visible");
  esperaAviso = setTimeout(() => $("#aviso").removeClass("aviso--visible"), 3000);
}

/* =============== 3. DETALLE (pack.html) =============== */
const pack = PACKS.find((p) => p.id === new URLSearchParams(location.search).get("id"));
const datos = {}; // cervezas de la API, por id
let cantidad = 1;

/* ---------- Líneas de características ----------
   "limites" separa los tramos, que ocupan todos lo mismo en la línea.
   Amargor, alcohol y color usan los mismos tramos que los filtros.
   "oficial" es el campo de CERVEZAS_OFICIALES que ya da la posición, de 0 a 100 */
const LINEAS = [
  {
    titulo: "Amargor",
    campo: "ibu",
    oficial: "amargor",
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
    oficial: "color",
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
    soloAPI: true, // BrewDog no publica la densidad en sus fichas
  },
  {
    titulo: "Sabor a malta",
    oficial: "malta",
    tramos: ["Poco", "Medio", "Alto", "Muy alto"],
    soloOficial: true, // PunkAPI no lo tiene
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
  const esPosicion = cerveza.oficial && linea.oficial;
  const valor = cerveza[esPosicion ? linea.oficial : linea.campo];
  const $linea = $('<div class="linea">');
  const $titulo = $('<h3 class="linea__titulo">').text(linea.titulo);
  if (valor === null || valor === undefined) {
    return $linea.append($titulo.append(" ", $("<span>").text("Sin datos")));
  }

  const { tramo, porcentaje } = esPosicion
    ? { tramo: tramoOficial(valor), porcentaje: valor }
    : situar(valor, linea.limites);
  const medida = esPosicion ? "" : ` · ${linea.texto(valor)}`;
  $titulo.append(" ", $("<span>").text(linea.tramos[tramo] + medida));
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

// "RUBIA 4,3%" para las cervezas que no están en la API
function etiquetaOficial(cerveza) {
  const color = cerveza.color === undefined ? "" : `${["Rubia", "Ámbar", "Tostada", "Negra"][tramoOficial(cerveza.color)]} `;
  return `${color}${formatoGrados(cerveza.abv)}`.toUpperCase();
}

// Deja los datos de la API y los oficiales con la misma forma
function prepararCerveza(id) {
  if (CERVEZAS_OFICIALES[id]) {
    const cerveza = CERVEZAS_OFICIALES[id];
    return { ...cerveza, oficial: true, idioma: "es", etiqueta: etiquetaOficial(cerveza) };
  }
  const cerveza = traducir(datos[id]);
  return {
    ...cerveza,
    etiqueta: textoEtiqueta(cerveza),
    eslogan: cerveza.tagline,
    descripcion: cerveza.description,
    maridaje: cerveza.food_pairing,
    maltas: textoIngredientes(cerveza.ingredients.malt),
    lupulos: textoIngredientes(cerveza.ingredients.hops),
    levadura: cerveza.ingredients.yeast || "Sin datos",
  };
}

function pintarCerveza(id) {
  const cerveza = prepararCerveza(id);
  $("#cerveza-etiqueta").text(cerveza.etiqueta);
  $("#cerveza-eslogan").text(cerveza.eslogan);
  $("#cerveza-descripcion").text(cerveza.descripcion);
  $("#cerveza-eslogan, #cerveza-descripcion, #cerveza-maridaje").attr("lang", cerveza.idioma);
  $("#cerveza-maridaje").empty().append(
    cerveza.maridaje.map((plato) =>
      $("<li>").append(
        '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>',
        $("<span>").text(plato),
      ),
    ),
  );
  $("#cerveza-maltas").text(cerveza.maltas);
  $("#cerveza-lupulos").text(cerveza.lupulos);
  // La API da la levadura; las fichas oficiales, la lista de ingredientes de la lata
  $("#cerveza-resto-titulo").text(cerveza.oficial ? "Contiene:" : "Levadura:");
  $("#cerveza-resto").text(cerveza.oficial ? cerveza.ingredientes : cerveza.levadura);
  const lineas = LINEAS.filter((linea) => !(cerveza.oficial ? linea.soloAPI : linea.soloOficial));
  $("#lineas").empty().append(lineas.map((linea) => crearLinea(linea, cerveza)));
  $(".selector__boton").each(function () {
    $(this).attr("aria-pressed", String($(this).data("id") === id));
  });
}

// Los mix packs tienen un botón por cerveza
function pintarSelector() {
  if (pack.cervezas.length < 2) return;
  $("#selector-botones").empty().append(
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
  const ids = idsDeLaAPI([pack]);
  mostrarCerveza("cargando");
  try {
    if (ids.length) {
      const params = new URLSearchParams({ page: 1, per_page: POR_PAGINA, ids: ids.join(",") });
      const respuesta = await fetch(`${API}/beers?${params}`);
      if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
      (await respuesta.json()).forEach((cerveza) => (datos[cerveza.id] = cerveza));
    }
    pintarSelector();
    pintarCerveza(pack.cervezas[0].id);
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
