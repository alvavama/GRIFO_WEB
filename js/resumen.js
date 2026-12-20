/* =========================================================
   RESUMEN DE COMPRA: pinta la cesta de la tienda
   Necesita jQuery y js/carrito.js
   ========================================================= */
$(function () {
  let carrito = leerCarrito();

  /* ---------- Pintar ---------- */
  function crearLinea(pack) {
    const $li = $(
      '<li class="linea">' +
        '<div class="linea__producto">' +
          '<div class="linea__foto"></div>' +
          '<div><h2 class="linea__nombre" lang="en"></h2><p class="linea__estilo"></p></div>' +
        '</div>' +
        '<div class="cantidad">' +
          '<button type="button" class="menos"><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
          '<output class="cantidad__valor" aria-live="polite"></output>' +
          '<button type="button" class="mas"><i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
        '</div>' +
        '<p class="linea__precio"></p>' +
        '<p class="linea__subtotal"></p>' +
        '<button type="button" class="borrar"><i class="fa-regular fa-trash-can" aria-hidden="true"></i></button>' +
      '</li>'
    ).attr('data-id', pack.id);

    $li.find('.linea__foto').append($('<img>').attr({ src: pack.imagen, alt: '' }));
    $li.find('.linea__nombre').text(pack.nombre);
    $li.find('.linea__estilo').text(pack.latas ? pack.latas + ' latas' : '');
    $li.find('.linea__precio').text(formatoEuros(pack.precio) + '/Und');
    $li.find('.menos').attr('aria-label', 'Quitar una unidad de ' + pack.nombre);
    $li.find('.mas').attr('aria-label', 'Añadir una unidad de ' + pack.nombre);
    $li.find('.borrar').attr('aria-label', 'Eliminar ' + pack.nombre);
    actualizarLinea($li, pack);
    return $li;
  }

  function actualizarLinea($li, pack) {
    $li.find('.cantidad__valor').text(pack.cantidad);
    $li.find('.linea__subtotal').text(formatoEuros(pack.precio * pack.cantidad));
    $li.find('.menos').prop('disabled', pack.cantidad <= 1);
    $li.find('.mas').prop('disabled', pack.cantidad >= CANTIDAD_MAXIMA);
  }

  function pintarTotales() {
    const t = calcularTotales();
    $('#t-subtotal').text(formatoEuros(t.subtotal));
    $('#t-desc').text('−' + formatoEuros(t.descuento));
    $('#f-desc').prop('hidden', !t.descuento);
    $('#t-nac').text(formatoEuros(ENVIO.nacional));
    $('#t-int').text(formatoEuros(ENVIO.internacional));
    $('input[name="envio"]').each(function () { this.checked = this.value === leerEnvio(); });
    $('#t-iva').text(IVA * 100 + '% incl.');
    $('#t-total').text(formatoEuros(t.total));
  }

  function pintar() {
    const hay = carrito.length > 0;
    $('#vacio').prop('hidden', hay);
    $('#carrito').prop('hidden', !hay);
    $('#lineas').empty().append(carrito.map(crearLinea));
    pintarTotales();
  }

  /* ---------- Cantidad y borrar ---------- */
  $('#lineas').on('click', '.menos, .mas', function () {
    const $li = $(this).closest('.linea');
    const pack = carrito.find((p) => p.id === $li.attr('data-id'));
    const nueva = pack.cantidad + ($(this).hasClass('mas') ? 1 : -1);
    if (nueva < 1 || nueva > CANTIDAD_MAXIMA) return;
    pack.cantidad = nueva;
    guardarCarrito(carrito);
    actualizarLinea($li, pack);
    pintarTotales();
  });

  $('#lineas').on('click', '.borrar', function () {
    const id = $(this).closest('.linea').attr('data-id');
    carrito = carrito.filter((pack) => pack.id !== id);
    guardarCarrito(carrito);
    pintar();
  });

  /* ---------- Envío y cupón ---------- */
  $('input[name="envio"]').on('change', function () {
    localStorage.setItem('grifo_envio', this.value);
    pintarTotales();
  });

  $('#form-cupon').on('submit', function (e) {
    e.preventDefault();
    const codigo = $('#cupon').val().trim().toUpperCase();
    const valido = Object.hasOwn(CUPONES, codigo);
    if (valido) sessionStorage.setItem('cupon', codigo);
    $('#cupon-msg')
      .toggleClass('cupon__msg--error', !valido)
      .text(valido ? 'Cupón aplicado.' : codigo ? 'Ese código no es válido.' : 'Escribe un código.');
    pintarTotales();
  });

  /* ---------- Menú móvil y newsletter ---------- */
  const $menu = $('.menu-movil');
  const $burger = $('.hamburguesa');
  function cerrarMenu() { $menu.removeClass('menu-movil--abierto'); $burger.attr('aria-expanded', false); }
  $burger.on('click', function () {
    $(this).attr('aria-expanded', $menu.toggleClass('menu-movil--abierto').hasClass('menu-movil--abierto'));
  });
  $menu.on('click', 'a', cerrarMenu);
  $(window).on('resize', function () { if (window.innerWidth >= 768) cerrarMenu(); });

  $('.newsletter').on('submit', function (e) {
    e.preventDefault();
    const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(($(this).find('input[type="email"]').val() || '').trim());
    $('.newsletter-mensaje').text(valido ? '¡Gracias! Te avisaremos de lo próximo que salga del grifo.' : 'Escribe un email válido.');
    if (valido) this.reset();
  });

  /* ---------- Inicio ---------- */
  // Al volver con el botón "atrás" la página puede venir de memoria: se vuelve a leer la cesta
  $(window).on('pageshow', function () { carrito = leerCarrito(); pintar(); });
  $('#cupon').val(sessionStorage.getItem('cupon') || '');
  pintar();
});
