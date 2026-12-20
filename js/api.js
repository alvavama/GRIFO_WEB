/* BRIEF: API EXTERNA (PUNKAPI) */
const api = "https://punkapi.dev/api/v3";
const porpagina = 30;

/* FILTROS DE LA API */
const listafiltros = {
  alcohol: {
    suave: { abv_lt: 4.6 },
    ligera: { abv_gt: 4.5, abv_lt: 6.1 },
    media: { abv_gt: 6, abv_lt: 8.1 },
    fuerte: { abv_gt: 8, abv_lt: 10.1 },
    "muy-fuerte": { abv_gt: 10 },
  },
  amargor: {
    "poco-amarga": { ibu_lt: 25 },
    equilibrada: { ibu_gt: 24, ibu_lt: 50 },
    amarga: { ibu_gt: 49, ibu_lt: 80 },
    "muy-amarga": { ibu_gt: 79 },
  },
  color: {
    rubia: { ebc_lt: 16 },
    ambar: { ebc_gt: 15, ebc_lt: 40 },
    tostada: { ebc_gt: 39, ebc_lt: 80 },
    negra: { ebc_gt: 79 },
  },
  maridaje: {
    pollo: { food: "chicken" },
    "carne-roja": { food: "beef" },
    cerdo: { food: "pork" },
    pescado: { food: "fish" },
    picante: { food: "spicy" },
    queso: { food: "cheese" },
    ensaladas: { food: "salad" },
    chocolate: { food: "chocolate" },
    postres: { food: "cake" },
  },
};

/* FUNCIONES COMUNES */
function urlimagen(nombrearchivo) {
  return `${api}/images/${nombrearchivo}`;
}

function etiquetacolor(ebc) {
  if (ebc === null || ebc === undefined) return null;
  if (ebc < 16) return "Rubia";
  if (ebc < 40) return "Ámbar";
  if (ebc < 80) return "Tostada";
  return "Negra";
}

function formatogrados(abv) {
  return `${abv.toLocaleString("es-ES")}%`;
}

function textoetiqueta(cerveza) {
  const partes = [];
  const color = etiquetacolor(cerveza.ebc);
  if (color) partes.push(color);
  partes.push(formatogrados(cerveza.abv));
  if (cerveza.ibu !== null && cerveza.ibu !== undefined)
    partes.push(`${cerveza.ibu} IBU`);
  return partes.join(" ").toUpperCase();
}

function sinrepetir(lista) {
  return [...new Set((lista || []).map((item) => item.name))];
}

function limpiartexto(texto) {
  return texto
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "_");
}

function crearimagen(cerveza) {
  return $("<img>")
    .one("error", function () {
      this.src = "img/sin-imagen.png";
    })
    .attr({ alt: cerveza.name, src: urlimagen(cerveza.image) });
}
