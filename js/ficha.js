/* BRIEF: ESTADOS DE CARGA, ERROR Y NO ENCONTRADA */
function mostrarvista(nombre) {
  $('.estado, #ficha').prop('hidden', true);
  $(nombre === 'ficha' ? '#ficha' : `#estado${nombre}`).prop('hidden', false);
}

/* TRADUCCIÓN */
function traducir(cerveza) {
  const textos = textosespanol[cerveza.id];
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

function traduciringrediente(nombre) {
  return ingredienteses[nombre.trim()] || nombre.trim();
}

/* PINTAR LA FICHA */
function pintarficha(cerveza) {
  $('#fichaimagen').empty().append(crearimagen(cerveza));
  $('#fichaetiqueta').text(textoetiqueta(cerveza));
  $('#fichanombre').text(cerveza.name);
  $('#fichaeslogan').text(cerveza.tagline);
  $('#fichadescripcion').text(cerveza.description);
  $('#fichaconsejo').text(`“${cerveza.brewers_tips}”`);
  $('#fichaeslogan, #fichadescripcion, #fichaconsejo').attr('lang', cerveza.idioma);
}

function pintarmaridaje(platos, idioma) {
  const $wrapper = $('#acordeonmaridaje .swiper-wrapper').empty();
  platos.forEach(plato => {
    $('<div class="swiper-slide slidemaridaje">')
      .append($('<p>').attr('lang', idioma).text(plato))
      .appendTo($wrapper);
  });
}

function pintaringredientes(ingredientes) {
  const maltas = [...new Set(sinrepetir(ingredientes.malt).map(traduciringrediente))];
  const lupulos = sinrepetir(ingredientes.hops);
  const levadura = ingredientes.yeast;
  const $acordeon = $('#acordeoningredientes');

  if (!maltas.length && !lupulos.length && !levadura) {
    $acordeon.find('.contenidoacordeon').empty()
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
    $('<div class="swiper-slide slideingredientes">')
      .append($('<h3>').text(titulo), $lista)
      .appendTo($wrapper);
  });
}

/* BRIEF: PETICIÓN A LA API CON FETCH (VISTA DE DETALLE) */
async function cargarficha() {
  const id = Number(new URLSearchParams(location.search).get('id'));
  if (!Number.isInteger(id) || id < 1 || id > 415) {
    mostrarvista('noencontrada');
    return;
  }

  mostrarvista('cargando');
  try {
    const respuesta = await fetch(`${api}/beers/${id}`);
    if (!respuesta.ok) throw new Error(`Error ${respuesta.status}`);
    const cerveza = traducir(await respuesta.json());
    pintarficha(cerveza);
    pintarmaridaje(cerveza.food_pairing, cerveza.idioma);
    pintaringredientes(cerveza.ingredients);
    document.title = `${cerveza.name} | GRIFO × BrewDog`;
    mostrarvista('ficha');
  } catch (error) {
    mostrarvista('error');
  }
}

/* BRIEF: ACORDEONES CON JQUERY Y CARRUSELES CON LA LIBRERÍA SWIPER */
const carruseles = {};
const slidesvisibles = {
  maridaje: { slidesPerView: 1, breakpoints: { 768: { slidesPerView: 2 } } },
  ingredientes: { slidesPerView: 1, breakpoints: { 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } } }
};

$('.tituloacordeon').on('click', function () {
  const $cabecera = $(this);
  const $acordeon = $cabecera.closest('.acordeon');
  const nombre = $acordeon.data('carrusel');
  const abierto = $cabecera.attr('aria-expanded') === 'true';

  $cabecera.attr('aria-expanded', String(!abierto));
  $acordeon.toggleClass('acordeonabierto', !abierto);

  $acordeon.find('.contenidoacordeon').slideToggle(300, function () {
    if (abierto) return;
    const $swiper = $acordeon.find('.swiper');
    if (!$swiper.length) return;
    if (carruseles[nombre]) {
      carruseles[nombre].update();
      return;
    }
    carruseles[nombre] = new Swiper($swiper[0], {
      ...slidesvisibles[nombre],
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

/* BOTONES */
$('#volver').on('click', function (evento) {
  if (document.referrer.includes('catalogo.html')) {
    evento.preventDefault();
    history.back();
  }
});
$('#reintentar').on('click', cargarficha);

cargarficha();
