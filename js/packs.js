/* PACKS Y PRECIOS */

const listapacks = [
  {
    id: "alcoholfreemixpack",
    nombre: "Alcohol Free Mix Pack",
    latas: 8,
    precio: 17.9,
    descripcion: "Las mismas ganas, sin alcohol. Cuatro AF de BrewDog, dos latas de cada, para quien conduce, entrena o simplemente no le apetece.",
    imagen: "img/pack-sin-alcohol.png",
    caja: true,
    personalizable: true,
    cervezas: [
      { nombre: "Wingman AF", cantidad: 2, id: "wingmanaf" },
      { nombre: "Hazy Jane AF", cantidad: 2, id: "hazyjaneaf" },
      { nombre: "Punk AF", cantidad: 2, id: "punkaf" },
      { nombre: "Lost AF", cantidad: 2, id: "lostaf" },
    ],
  },
  {
    id: "mixpack",
    nombre: "Mix Pack",
    latas: 10,
    precio: 21.9,
    descripcion: "Cinco clásicos de BrewDog, dos latas de cada, para empezar sin pensarlo mucho y descubrir cuál es la tuya.",
    imagen: "img/pack-con-alcohol.png",
    caja: true,
    personalizable: true,
    cervezas: [
      { nombre: "Wingman", cantidad: 2, id: "wingman" },
      { nombre: "Hazy Jane", cantidad: 2, id: 268 },
      { nombre: "Punk IPA", cantidad: 2, id: 2 },
      { nombre: "Elvis Juice", cantidad: 2, id: 211 },
      { nombre: "Hazy Jane Tropical", cantidad: 2, id: "hazyjanetropical" },
    ],
  },
  {
    id: "wingman",
    nombre: "Wingman",
    latas: 6,
    precio: 12.9,
    descripcion: "Seis latas de Session IPA: ligera, jugosa y fácil de beber. La copiloto perfecta para cualquier plan.",
    imagen: "img/pack-wingman.png",
    cervezas: [{ nombre: "Wingman", cantidad: 6, id: "wingman" }],
  },
  {
    id: "punkipa",
    nombre: "Punk IPA",
    latas: 6,
    precio: 12.9,
    descripcion: "Seis latas de la IPA que lo empezó todo: tropical, lupulada y con el amargor justo.",
    imagen: "img/pack-punk-ipa.png",
    cervezas: [{ nombre: "Punk IPA", cantidad: 6, id: 2 }],
  },
  {
    id: "doublehazyjane",
    nombre: "Double Hazy Jane",
    latas: 6,
    precio: 15.9,
    descripcion: "Seis latas de New England IPA turbia y con más de todo: más fruta, más cuerpo y más fuerza.",
    imagen: "img/pack-double-hazy.png",
    cervezas: [{ nombre: "Double Hazy Jane", cantidad: 6, id: "doublehazyjane" }],
  },
  {
    id: "coldbeer",
    nombre: "Cold Beer",
    latas: 6,
    precio: 10.9,
    descripcion: "Seis latas de lager fría, limpia y sin complicaciones. Hace justo lo que dice la lata.",
    imagen: "img/pack-cold-beer.png",
    cervezas: [{ nombre: "Cold Beer", cantidad: 6, id: "coldbeer" }],
  },
  {
    id: "jackhammer",
    nombre: "Jack Hammer",
    latas: 6,
    precio: 14.9,
    descripcion: "Seis latas de IPA implacable: resinosa, cítrica y muy amarga. Solo para amantes del lúpulo.",
    imagen: "img/pack-jack-hammer.png",
    cervezas: [{ nombre: "Jack Hammer", cantidad: 6, id: 90 }],
  },
  {
    id: "hoppychristmas",
    nombre: "Hoppy Christmas",
    latas: 6,
    precio: 13.9,
    descripcion: "Seis latas de IPA festiva con piña, cítricos y papaya. La Navidad, con más lúpulo y menos turrón.",
    imagen: "img/pack-hoppy-christmas.png",
    cervezas: [{ nombre: "Hoppy Christmas", cantidad: 6, id: 99 }],
  },
  {
    id: "electricindia",
    nombre: "Electric India",
    latas: 6,
    precio: 13.9,
    descripcion: "Seis latas de saison lupulada, especiada y afrutada, con pimienta y miel de brezo.",
    imagen: "img/pack-electric-india.png",
    cervezas: [{ nombre: "Electric India", cantidad: 6, id: 120 }],
  },
  {
    id: "lostlager",
    nombre: "Lost Lager",
    latas: 6,
    precio: 11.9,
    descripcion: "Seis latas de pilsner con dry hopping: crujiente, cítrica y muy refrescante.",
    imagen: "img/pack-lost-lager.png",
    cervezas: [{ nombre: "Lost Lager", cantidad: 6, id: 366 }],
  },
  {
    id: "blackheart",
    nombre: "Black Heart",
    latas: 6,
    precio: 13.9,
    descripcion: "Seis latas de stout negra, cremosa y tostada, con notas de café y chocolate.",
    imagen: "img/pack-black-heart.png",
    cervezas: [{ nombre: "Black Heart", cantidad: 6, id: "blackheart" }],
  },
  {
    id: "wingmanaf",
    nombre: "Wingman Alcohol Free",
    latas: 6,
    precio: 11.9,
    descripcion: "Seis latas de Session IPA sin alcohol. Todo el lúpulo de la Wingman, cero excusas.",
    imagen: "img/pack-wingman-sin-alcohol.png",
    cervezas: [{ nombre: "Wingman AF", cantidad: 6, id: "wingmanaf" }],
  },
];

/* CERVEZAS QUE NO ESTÁN EN LA API */
const otrascervezas = {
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
  wingmanaf: {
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
  hazyjaneaf: {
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
  punkaf: {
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
  lostaf: {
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
  hazyjanetropical: {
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
  doublehazyjane: {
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
  coldbeer: {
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
  blackheart: {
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

function tramooficial(porcentaje) {
  return Math.min(Math.floor(porcentaje / 25), 3);
}

function idsapi(packs) {
  const ids = packs.flatMap((pack) => pack.cervezas.map((cerveza) => cerveza.id));
  return [...new Set(ids.filter(Number.isInteger))];
}

function formatoprecio(euros) {
  return `${euros.toFixed(2).replace(".", ",")} €`;
}

function crearimagenpack(pack) {
  const alt = pack.caja
    ? `Caja ${pack.nombre} de BrewDog con ${pack.latas} latas`
    : `Seis latas de ${pack.nombre} de BrewDog`;
  return $(`<span class="fotopack foto${pack.id}">`)
    .toggleClass("fotoseis", !pack.caja)
    .append($("<img>").attr({ src: pack.imagen, alt }));
}

/* CARRITO Y CESTA */
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  sessionStorage.removeItem("carrito");
}

function anadiralcarrito(pack, cantidad) {
  const carrito = leercarrito();
  const linea = carrito.find((producto) => producto.id === pack.id);
  const hueco = maximo - (linea ? linea.cantidad : 0);
  if (hueco <= 0) {
    avisar(`Ya tienes el máximo de ${maximo} × ${pack.nombre}`);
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
      latas: pack.latas,
    });
  }
  try {
    guardarcarrito(carrito);
    pintarcesta(true);
    const tope = anadidos < cantidad ? ` (máximo ${maximo})` : "";
    avisar(`Añadido al carrito: ${anadidos} × ${pack.nombre}${tope}`);
  } catch (error) {
    avisar("No se ha podido guardar en el carrito");
  }
}

function pintarcesta(consalto) {
  const total = leercarrito().reduce((suma, linea) => suma + linea.cantidad, 0);
  $("#cestacantidad").text(total);
  const $cesta = $("#cesta").toggleClass("cestavisible", total > 0).removeClass("cestasalto");
  if (consalto && $cesta.length) {
    $cesta[0].offsetWidth;
    $cesta.addClass("cestasalto");
  }
}
$(window).on("pageshow", () => pintarcesta(false));

let esperaaviso = null;
function avisar(texto) {
  clearTimeout(esperaaviso);
  $("#aviso").text(texto).addClass("avisovisible");
  esperaaviso = setTimeout(() => $("#aviso").removeClass("avisovisible"), 3000);
}

/* FICHA DE PACK */
const pack = listapacks.find((p) => p.id === new URLSearchParams(location.search).get("id"));
const datos = {};
let cantidad = 1;

/* BARRAS DE CARACTERÍSTICAS */
const listalineas = [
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
    texto: formatogrados,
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
    campo: "target_fg",
    texto: (valor) => `densidad ${valor}`,
    limites: [1003, 1007.5, 1011.5, 1015.5, 1020],
    tramos: ["Ligero", "Medio", "Con cuerpo", "Denso"],
    soloapi: true,
  },
  {
    titulo: "Sabor a malta",
    oficial: "malta",
    tramos: ["Poco", "Medio", "Alto", "Muy alto"],
    solooficial: true,
  },
];

function situar(valor, limites) {
  const total = limites.length - 1;
  const acotado = Math.min(Math.max(valor, limites[0]), limites[total]);
  let tramo = 0;
  while (tramo < total - 1 && acotado >= limites[tramo + 1]) tramo++;
  const dentro = (acotado - limites[tramo]) / (limites[tramo + 1] - limites[tramo]);
  return { tramo, porcentaje: ((tramo + dentro) / total) * 100 };
}

function crearlinea(linea, cerveza) {
  const esposicion = cerveza.oficial && linea.oficial;
  const valor = cerveza[esposicion ? linea.oficial : linea.campo];
  const $linea = $('<div class="medidor">');
  const $titulo = $('<h3 class="titulomedidor">').text(linea.titulo);
  if (valor === null || valor === undefined) {
    return $linea.append($titulo.append(" ", $("<span>").text("Sin datos")));
  }

  const { tramo, porcentaje } = esposicion
    ? { tramo: tramooficial(valor), porcentaje: valor }
    : situar(valor, linea.limites);
  const medida = esposicion ? "" : ` · ${linea.texto(valor)}`;
  $titulo.append(" ", $("<span>").text(linea.tramos[tramo] + medida));
  const $tramos = $('<div class="tramos" aria-hidden="true">').append(
    linea.tramos.map((nombre, i) =>
      $("<span>").text(nombre).toggleClass("tramoactivo", i === tramo),
    ),
  );
  const $barra = $('<div class="barramedidor" aria-hidden="true">')
    .toggleClass("barracolor", Boolean(linea.degradado))
    .append($('<span class="puntomedidor">').css("left", `${porcentaje}%`));
  return $linea.append($titulo, $tramos, $barra);
}

/* INFORMACIÓN DE LA CERVEZA */
function traducir(cerveza) {
  const textos = textosespanol[cerveza.id];
  if (!textos) return { ...cerveza, idioma: "en" };
  return {
    ...cerveza,
    idioma: "es",
    tagline: textos.eslogan,
    description: textos.descripcion,
    food_pairing: textos.maridaje,
  };
}

function textoingredientes(lista) {
  const nombres = sinrepetir(lista).map((n) => ingredienteses[n.trim()] || n.trim());
  return [...new Set(nombres)].join(", ") || "Sin datos";
}

function etiquetaoficial(cerveza) {
  const color = cerveza.color === undefined ? "" : `${["Rubia", "Ámbar", "Tostada", "Negra"][tramooficial(cerveza.color)]} `;
  return `${color}${formatogrados(cerveza.abv)}`.toUpperCase();
}

function prepararcerveza(id) {
  if (otrascervezas[id]) {
    const cerveza = otrascervezas[id];
    return { ...cerveza, oficial: true, idioma: "es", etiqueta: etiquetaoficial(cerveza) };
  }
  const cerveza = traducir(datos[id]);
  return {
    ...cerveza,
    etiqueta: textoetiqueta(cerveza),
    eslogan: cerveza.tagline,
    descripcion: cerveza.description,
    maridaje: cerveza.food_pairing,
    maltas: textoingredientes(cerveza.ingredients.malt),
    lupulos: textoingredientes(cerveza.ingredients.hops),
    levadura: cerveza.ingredients.yeast || "Sin datos",
  };
}

function pintarcerveza(id) {
  const cerveza = prepararcerveza(id);
  $("#cervezaetiqueta").text(cerveza.etiqueta);
  $("#cervezaeslogan").text(cerveza.eslogan);
  $("#cervezadescripcion").text(cerveza.descripcion);
  $("#cervezaeslogan, #cervezadescripcion, #cervezamaridaje").attr("lang", cerveza.idioma);
  $("#cervezamaridaje").empty().append(
    cerveza.maridaje.map((plato) =>
      $("<li>").append(
        '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>',
        $("<span>").text(plato),
      ),
    ),
  );
  $("#cervezamaltas").text(cerveza.maltas);
  $("#cervezalupulos").text(cerveza.lupulos);
  $("#cervezarestotitulo").text(cerveza.oficial ? "Contiene:" : "Levadura:");
  $("#cervezaresto").text(cerveza.oficial ? cerveza.ingredientes : cerveza.levadura);
  const lineas = listalineas.filter((linea) => !(cerveza.oficial ? linea.soloapi : linea.solooficial));
  $("#lineas").empty().append(lineas.map((linea) => crearlinea(linea, cerveza)));
  $(".botonselector").each(function () {
    $(this).attr("aria-pressed", String($(this).data("id") === id));
  });
}

function pintarselector() {
  if (pack.cervezas.length < 2) return;
  $("#selectorbotones").empty().append(
    pack.cervezas.map((cerveza) =>
      $('<button class="botonselector" type="button" lang="en">')
        .text(cerveza.nombre)
        .data("id", cerveza.id)
        .on("click", () => pintarcerveza(cerveza.id)),
    ),
  );
  $("#selector").prop("hidden", false);
}

/* BRIEF: PETICIÓN A LA API CON FETCH Y ESTADOS DE CARGA Y ERROR */
function mostrarcerveza(nombre) {
  $("#estadocargando, #estadoerror, #cerveza").prop("hidden", true);
  $(nombre === "cerveza" ? "#cerveza" : `#estado${nombre}`).prop("hidden", false);
}

async function cargarcervezas() {
  const ids = idsapi([pack]);
  mostrarcerveza("cargando");
  try {
    if (ids.length) {
      const params = new URLSearchParams({ page: 1, per_page: porpagina, ids: ids.join(",") });
      const respuesta = await fetch(`${api}/beers?${params}`);
      if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
      (await respuesta.json()).forEach((cerveza) => (datos[cerveza.id] = cerveza));
    }
    pintarselector();
    pintarcerveza(pack.cervezas[0].id);
    mostrarcerveza("cerveza");
  } catch (error) {
    mostrarcerveza("error");
  }
}

/* CANTIDAD Y TOTAL */
function cambiarcantidad(nueva) {
  cantidad = Math.min(Math.max(nueva, 1), maximo);
  $("#cantidad").text(cantidad);
  $("#total").text(formatoprecio(pack.precio * cantidad));
  $("#menos").prop("disabled", cantidad === 1);
  $("#mas").prop("disabled", cantidad === maximo);
}

function pintarpack() {
  document.title = `${pack.nombre} | Tienda GRIFO × BrewDog`;
  $("#packimagen").append(crearimagenpack(pack));
  $("#packnombre").text(pack.nombre);
  $("#packdescripcion").text(pack.descripcion);
  $("#packprecio").text(formatoprecio(pack.precio));
  $("#packcontenido").append(
    pack.cervezas.map((cerveza) =>
      $("<li>").append(
        $("<strong>").text(`${cerveza.cantidad} × `),
        $('<span lang="en">').text(cerveza.nombre),
      ),
    ),
  );
  $("#personaliza").prop("hidden", !pack.personalizable);
  cambiarcantidad(1);
}

if (pack && $("#detalle").length) {
  $("#menos").on("click", () => cambiarcantidad(cantidad - 1));
  $("#mas").on("click", () => cambiarcantidad(cantidad + 1));
  $("#comprar").on("click", () => anadiralcarrito(pack, cantidad));
  $("#reintentar").on("click", cargarcervezas);
  pintarpack();
  $("#detalle").prop("hidden", false);
  cargarcervezas();
} else {
  $("#estadonoencontrado").prop("hidden", false);
}

$("#volver").on("click", function (evento) {
  if (document.referrer.includes("tienda.html")) {
    evento.preventDefault();
    history.back();
  }
});
