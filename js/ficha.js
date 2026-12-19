/* =========================================================
   FICHA: datos de una cerveza, acordeones y carruseles
   Necesita jQuery, Swiper, js/api.js y js/traducciones.js
   ========================================================= */

/* ---------- Estados: 'cargando', 'no-encontrada', 'error' o 'ficha' ---------- */
function mostrarVista(nombre) {
  $('.estado, #ficha').prop('hidden', true);
  $(nombre === 'ficha' ? '#ficha' : `#estado-${nombre}`).prop('hidden', false);
}

/* ---------- Traducción ---------- */
// La API solo da los textos en inglés: se cambian por los de js/traducciones.js.
// Si falta la traducción de una cerveza, se queda el texto original.
function traducir(cerveza) {
  const textos = TRADUCCIONES[cerveza.id];
  if (!textos) return { ...cerveza, idioma: 'en' };
  return {
    ...cerveza,
    idioma: 'es',
    tagline: textos.eslogan,
    description: textos.descripcion,
    food_pairing: textos.maridaje,
    brewers_tips: textos.consejo
  };
}

// Los nombres propios (Maris Otter, Simcoe...) no están en la lista y no cambian
function traducirIngrediente(nombre) {
  return INGREDIENTES_ES[nombre.trim()] || nombre.trim();
}

/* ---------- Pintar ---------- */
function pintarFicha(cerveza) {
  $('#ficha-imagen').empty().append(crearImagen(cerveza));
  $('#ficha-etiqueta').text(textoEtiqueta(cerveza));
  $('#ficha-nombre').text(cerveza.name);
  $('#ficha-eslogan').text(cerveza.tagline);
  $('#ficha-descripcion').text(cerveza.description);
  $('#ficha-consejo').text(`“${cerveza.brewers_tips}”`);
  $('#ficha-eslogan, #ficha-descripcion, #ficha-consejo').attr('lang', cerveza.idioma);
}

function pintarMaridaje(platos, idioma) {
  const $wrapper = $('#acordeon-maridaje .swiper-wrapper').empty();
  platos.forEach(plato => {
    $('<div class="swiper-slide slide-maridaje">')
      .append($('<p>').attr('lang', idioma).text(plato))
      .appendTo($wrapper);
  });
}

function pintarIngredientes(ingredientes) {
  const maltas = [...new Set(nombresUnicos(ingredientes.malt).map(traducirIngrediente))];
  const lupulos = nombresUnicos(ingredientes.hops);
  const levadura = ingredientes.yeast;
  const $acordeon = $('#acordeon-ingredientes');

  // Nº 89: sin ningún ingrediente -> texto y sin carrusel
  if (!maltas.length && !lupulos.length && !levadura) {
    $acordeon.find('.acordeon__panel').empty()
      .append($('<p>').text('No hay información de ingredientes para esta cerveza'));
    return;
  }

  const grupos = [
    ['Maltas', maltas],
    ['Lúpulos', lupulos],
    ['Levadura', levadura ? [levadura] : []]
  ];
  const $wrapper = $acordeon.find('.swiper-wrapper').empty();
  grupos.forEach(([titulo, nombres]) => {
    const $lista = $('<ul>');
    (nombres.length ? nombres : ['Sin datos'])
      .forEach(nombre => $lista.append($('<li>').text(nombre)));
    $('<div class="swiper-slide slide-ingredientes">')
      .append($('<h3>').text(titulo), $lista)
      .appendTo($wrapper);
  });
}

/* ---------- Petición a la API ---------- */
async function cargarFicha() {
  const id = Number(new URLSearchParams(location.search).get('id'));
  if (!Number.isInteger(id) || id < 1 || id > 415) {
    mostrarVista('no-encontrada'); // no se llama a la API
    return;
  }

  mostrarVista('cargando');
  try {
    const respuesta = await fetch(`${API}/beers/${id}`);
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    const cerveza = traducir(await respuesta.json()); // un objeto
    pintarFicha(cerveza);
    pintarMaridaje(cerveza.food_pairing, cerveza.idioma);
    pintarIngredientes(cerveza.ingredients); // los carruseles se crean al abrir cada acordeón
    document.title = `${cerveza.name} | GRIFO × BrewDog`;
    mostrarVista('ficha');
  } catch (error) {
    mostrarVista('error');
  }
}

/* ---------- Acordeones y carruseles ---------- */
const carruseles = {};
const VISIBLES = {
  maridaje: { slidesPerView: 1, breakpoints: { 768: { slidesPerView: 2 } } },
  ingredientes: { slidesPerView: 1, breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } } }
};

$('.acordeon__cabecera').on('click', function () {
  const $cabecera = $(this);
  const $acordeon = $cabecera.closest('.acordeon');
  const nombre = $acordeon.data('carrusel');
  const abierto = $cabecera.attr('aria-expanded') === 'true';

  $cabecera.attr('aria-expanded', String(!abierto));
  $acordeon.toggleClass('acordeon--abierto', !abierto);

  $acordeon.find('.acordeon__panel').slideToggle(300, function () {
    if (abierto) return; // se acaba de cerrar
    const $swiper = $acordeon.find('.swiper');
    if (!$swiper.length) return; // nº 89: no hay carrusel
    if (carruseles[nombre]) {
      carruseles[nombre].update();
      return;
    }
    // Se crea ahora, con el panel visible, para que Swiper mida bien el ancho
    carruseles[nombre] = new Swiper($swiper[0], {
      ...VISIBLES[nombre],
      speed: 400,
      loop: false,
      spaceBetween: 16,
      watchOverflow: true,
      navigation: {
        nextEl: $acordeon.find('.swiper-button-next')[0],
        prevEl: $acordeon.find('.swiper-button-prev')[0]
      },
      pagination: { el: $acordeon.find('.swiper-pagination')[0], clickable: true }
    });
  });
});

/* ---------- Botones ---------- */
// Volver: si venimos del catálogo, página anterior (conserva los filtros)
$('#volver').on('click', function (evento) {
  if (document.referrer.includes('catalogo.html')) {
    evento.preventDefault();
    history.back();
  }
});
$('#reintentar').on('click', cargarFicha);

cargarFicha();
