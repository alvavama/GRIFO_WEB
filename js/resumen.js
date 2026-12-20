$(function () {
  let carrito = leercarrito();

  /* PRODUCTOS Y TOTALES */
  function crearlinea(pack) {
    const $li = $(
      '<li class="producto">' +
        '<div class="infoproducto">' +
          '<div class="fotoproducto"></div>' +
          '<div><h2 class="nombreproducto" lang="en"></h2><p class="latasproducto"></p></div>' +
        '</div>' +
        '<div class="cantidad">' +
          '<button type="button" class="menos"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
          '<output class="numeroproducto" aria-live="polite"></output>' +
          '<button type="button" class="mas"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
        '</div>' +
        '<p class="precioproducto"></p>' +
        '<p class="subtotalproducto"></p>' +
        '<button type="button" class="borrar"><i class="fa-regular fa-trash-can" aria-hidden="true"></i></button>' +
      '</li>'
    ).attr('data-id', pack.id);

    $li.find('.fotoproducto').append($('<img>').attr({ src: pack.imagen, alt: '' }));
    $li.find('.nombreproducto').text(pack.nombre);
    $li.find('.latasproducto').text(pack.latas ? pack.latas + ' latas' : '');
    $li.find('.precioproducto').text(formatoeuros(pack.precio) + '/Und');
    $li.find('.menos').attr('aria-label', 'Quitar una unidad de ' + pack.nombre);
    $li.find('.mas').attr('aria-label', 'Añadir una unidad de ' + pack.nombre);
    $li.find('.borrar').attr('aria-label', 'Eliminar ' + pack.nombre);
    actualizarlinea($li, pack);
    return $li;
  }

  function actualizarlinea($li, pack) {
    $li.find('.numeroproducto').text(pack.cantidad);
    $li.find('.subtotalproducto').text(formatoeuros(pack.precio * pack.cantidad));
    $li.find('.menos').prop('disabled', pack.cantidad <= 1);
    $li.find('.mas').prop('disabled', pack.cantidad >= maximo);
  }

  function pintartotales() {
    const t = calculartotales();
    $('#subtotal').text(formatoeuros(t.subtotal));
    $('#descuento').text('−' + formatoeuros(t.descuento));
    $('#filadescuento').prop('hidden', !t.descuento);
    $('#envionacional').text(formatoeuros(precioenvio.nacional));
    $('#enviointernacional').text(formatoeuros(precioenvio.internacional));
    $('input[name="envio"]').each(function () { this.checked = this.value === leerenvio(); });
    $('#iva').text(impuesto * 100 + '% incl.');
    $('#totalfinal').text(formatoeuros(t.total));
  }

  function pintar() {
    const hay = carrito.length > 0;
    $('#vacio').prop('hidden', hay);
    $('#carrito').prop('hidden', !hay);
    $('#lineas').empty().append(carrito.map(crearlinea));
    pintartotales();
  }

  /* BRIEF: CAMBIAR CANTIDAD Y BORRAR CON JQUERY */
  $('#lineas').on('click', '.menos, .mas', function () {
    const $li = $(this).closest('.producto');
    const pack = carrito.find((p) => p.id === $li.attr('data-id'));
    const nueva = pack.cantidad + ($(this).hasClass('mas') ? 1 : -1);
    if (nueva < 1 || nueva > maximo) return;
    pack.cantidad = nueva;
    guardarcarrito(carrito);
    actualizarlinea($li, pack);
    pintartotales();
  });

  $('#lineas').on('click', '.borrar', function () {
    const id = $(this).closest('.producto').attr('data-id');
    carrito = carrito.filter((pack) => pack.id !== id);
    guardarcarrito(carrito);
    pintar();
  });

  /* ENVÍO Y CUPÓN */
  $('input[name="envio"]').on('change', function () {
    localStorage.setItem('envio', this.value);
    pintartotales();
  });

  $('#formcupon').on('submit', function (e) {
    e.preventDefault();
    const codigo = $('#cupon').val().trim().toUpperCase();
    const valido = Object.hasOwn(listacupones, codigo);
    if (valido) sessionStorage.setItem('cupon', codigo);
    $('#cuponmensaje')
      .toggleClass('errorcupon', !valido)
      .text(valido ? 'Cupón aplicado.' : codigo ? 'Ese código no es válido.' : 'Escribe un código.');
    pintartotales();
  });

  /* BRIEF: MENÚ RESPONSIVE CON JQUERY */
  const $menu = $('.menumovil');
  const $burger = $('.hamburguesa');
  function cerrarmenu() { $menu.removeClass('menuabierto'); $burger.attr('aria-expanded', false); }
  $burger.on('click', function () {
    $(this).attr('aria-expanded', $menu.toggleClass('menuabierto').hasClass('menuabierto'));
  });
  $menu.on('click', 'a', cerrarmenu);
  $(window).on('resize', function () { if (window.innerWidth >= 1024) cerrarmenu(); });

  /* NEWSLETTER */
  $('.newsletter').on('submit', function (e) {
    e.preventDefault();
    const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(($(this).find('input[type="email"]').val() || '').trim());
    $('.mensajenewsletter').text(valido ? '¡Gracias! Te avisaremos de lo próximo que salga del grifo.' : 'Escribe un email válido.');
    if (valido) this.reset();
  });

  /* INICIO */
  $(window).on('pageshow', function () { carrito = leercarrito(); pintar(); });
  $('#cupon').val(sessionStorage.getItem('cupon') || '');
  pintar();
});
