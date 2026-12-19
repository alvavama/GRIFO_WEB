/* =========================================================
   GRIFO × BREWDOG: código compartido por catálogo y ficha
   Constantes de la API, filtros y funciones auxiliares
   ========================================================= */
const API = 'https://punkapi.dev/api/v3';
const POR_PAGINA = 30;

// Cada opción de filtro y los parámetros que envía a la API.
// Los rangos usan decimales porque la API solo tiene «mayor que» y «menor que».
const FILTROS = {
  alcohol: {
    'suave': { abv_lt: 4.6 },
    'ligera': { abv_gt: 4.5, abv_lt: 6.1 },
    'media': { abv_gt: 6, abv_lt: 8.1 },
    'fuerte': { abv_gt: 8, abv_lt: 10.1 },
    'muy-fuerte': { abv_gt: 10 }
  },
  amargor: {
    'poco-amarga': { ibu_lt: 25 },
    'equilibrada': { ibu_gt: 24, ibu_lt: 50 },
    'amarga': { ibu_gt: 49, ibu_lt: 80 },
    'muy-amarga': { ibu_gt: 79 }
  },
  color: {
    'rubia': { ebc_lt: 16 },
    'ambar': { ebc_gt: 15, ebc_lt: 40 },
    'tostada': { ebc_gt: 39, ebc_lt: 80 },
    'negra': { ebc_gt: 79 }
  },
  maridaje: {
    'pollo': { food: 'chicken' },
    'carne-roja': { food: 'beef' },
    'cerdo': { food: 'pork' },
    'pescado': { food: 'fish' },
    'picante': { food: 'spicy' },
    'queso': { food: 'cheese' },
    'ensaladas': { food: 'salad' },
    'chocolate': { food: 'chocolate' },
    'postres': { food: 'cake' }
  }
};

// URL completa de la imagen a partir del campo "image" ("001.png", "keg.png"...)
function urlImagen(nombreArchivo) {
  return `${API}/images/${nombreArchivo}`;
}

// Mismos límites que el filtro de Color
function etiquetaColor(ebc) {
  if (ebc === null || ebc === undefined) return null;
  if (ebc < 16) return 'Rubia';
  if (ebc < 40) return 'Ámbar';
  if (ebc < 80) return 'Tostada';
  return 'Negra';
}

// 6 -> "6%", 4.5 -> "4,5%"
function formatoGrados(abv) {
  return `${abv.toLocaleString('es-ES')}%`;
}

// Texto de la etiqueta, p. ej. "RUBIA 6% 60 IBU". Omite lo que llegue a null
function textoEtiqueta(cerveza) {
  const partes = [];
  const color = etiquetaColor(cerveza.ebc);
  if (color) partes.push(color);
  partes.push(formatoGrados(cerveza.abv));
  if (cerveza.ibu !== null && cerveza.ibu !== undefined) partes.push(`${cerveza.ibu} IBU`);
  return partes.join(' ').toUpperCase();
}

// Nombres de maltas o lúpulos sin repetir, en el orden en que llegan
function nombresUnicos(lista) {
  return [...new Set((lista || []).map(item => item.name))];
}

// Texto del buscador -> valor de beer_name: sin espacios extremos, sin tildes, espacios como "_"
function normalizarBusqueda(texto) {
  return texto
    .trim()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, '_');
}

// Crea el <img> de una cerveza. Si no carga, muestra la imagen local
function crearImagen(cerveza) {
  return $('<img>')
    .one('error', function () { this.src = 'img/sin-imagen.png'; })
    .attr({ alt: cerveza.name, src: urlImagen(cerveza.image) });
}
