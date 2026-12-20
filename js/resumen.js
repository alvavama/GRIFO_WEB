$(function () {
  const MAX_CANTIDAD = 99;
  const IMPUESTOS_INCLUIDOS = true; // true = el precio ya lleva IVA (solo se muestra); false = se suma al total
  let carrito = null;
  let temporizadorAviso;

  const num = (n, d) => n.toLocaleString('es-ES', { minimumFractionDigits: 0, maximumFractionDigits: d == null ? 2 : d });
  const corto = (n) => num(n) + '€';
  const largo = (n) => n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';
  const redondear = (n) => Math.round(n * 100) / 100;
  const buscar = (id) => carrito.items.find((i) => String(i.id) === String(id));

  function estado(texto, esError) {
    $('#estado').text(texto).toggleClass('estado--error', !!esError).prop('hidden', !texto);
  }
  function avisar(texto) {
    clearTimeout(temporizadorAviso);
    $('#aviso').text(texto).prop('hidden', false);
    temporizadorAviso = setTimeout(() => $('#aviso').prop('hidden', true), 5000);
  }

  function cargar() {
    estado('Cargando tu carrito…');
    API.obtener()
      .done(function (c) { carrito = c; pintar(); })
      .fail(function () {
        $('#carrito').prop('hidden', true);
        estado('No hemos podido cargar tu carrito. Recarga la página para intentarlo de nuevo.', true);
      });
  }

  function crearLinea(it) {
    const $li = $(
      '<li class="linea">' +
        '<div class="linea__producto">' +
          '<div class="linea__foto"></div>' +
          '<div><p class="linea__nombre"></p><p class="linea__estilo"></p></div>' +
        '</div>' +
        '<div class="cantidad">' +
          '<button type="button" class="menos">−</button>' +
          '<output class="cantidad__valor" aria-live="polite"></output>' +
          '<button type="button" class="mas">+</button>' +
        '</div>' +
        '<p class="linea__precio"></p>' +
        '<p class="linea__subtotal"></p>' +
        '<button type="button" class="borrar"><i class="fa-solid fa-trash" aria-hidden="true"></i></button>' +
      '</li>'
    ).attr('data-id', it.id);

    if (it.imagen) $li.find('.linea__foto').append($('<img>').attr({ src: it.imagen, alt: '', loading: 'lazy' }));
    $li.find('.linea__nombre').text(it.nombre);
    $li.find('.linea__estilo').text(it.estilo);
    $li.find('.linea__precio').text(corto(it.precio) + '/Und');
    $li.find('.menos').attr('aria-label', 'Quitar una unidad de ' + it.nombre);
    $li.find('.mas').attr('aria-label', 'Añadir una unidad de ' + it.nombre);
    $li.find('.borrar').attr('aria-label', 'Eliminar ' + it.nombre);
    actualizarLinea($li, it);
    return $li;
  }

  function actualizarLinea($li, it) {
    $li.removeAttr('aria-busy');
    $li.find('.cantidad__valor').text(it.cantidad);
    $li.find('.linea__subtotal').text(corto(redondear(it.precio * it.cantidad)));
    $li.find('.menos').prop('disabled', it.cantidad <= 1);
    $li.find('.mas').prop('disabled', it.cantidad >= MAX_CANTIDAD);
    $li.find('.borrar').prop('disabled', false);
  }

  function ocupado($li) {
    $li.attr('aria-busy', 'true').find('button').prop('disabled', true);
  }

  function pintar() {
    const hay = carrito.items.length > 0;
    $('#carrito').prop('hidden', false);
    $('.lineas__cabecera, #lineas, .resumen__pie, .acciones').prop('hidden', !hay);
    estado(hay ? '' : 'Tu carrito está vacío. Echa un vistazo al catálogo y vuelve cuando quieras.');

    const $ul = $('#lineas').empty();
    carrito.items.forEach((it) => $ul.append(crearLinea(it)));
    pintarTotales();
  }

  function calcular() {
    const subtotal = redondear(carrito.items.reduce((s, i) => s + i.precio * i.cantidad, 0));
    const envio = carrito.envio.tipo === 'internacional' ? carrito.envio.internacional : carrito.envio.nacional;
    const descuento = Math.min(carrito.descuento || 0, subtotal);
    const base = subtotal + carrito.personalizacion + envio - descuento;
    const total = redondear(IMPUESTOS_INCLUIDOS ? base : base * (1 + carrito.iva));
    return { subtotal: subtotal, descuento: descuento, total: total };
  }

  function pintarTotales() {
    const t = calcular();
    $('#t-subtotal').text(largo(t.subtotal));
    $('#t-desc').text('−' + largo(t.descuento));
    $('#f-desc').prop('hidden', t.descuento <= 0);
    $('#t-pers').text(largo(carrito.personalizacion));
    $('#t-nac').text(largo(carrito.envio.nacional));
    $('#t-int').text(largo(carrito.envio.internacional));
    $('#f-nac').toggleClass('desglose__fila--inactiva', carrito.envio.tipo !== 'nacional');
    $('#f-int').toggleClass('desglose__fila--inactiva', carrito.envio.tipo !== 'internacional');
    $('#t-iva').text(num(carrito.iva * 100, 0) + '%' + (IMPUESTOS_INCLUIDOS ? ' incluido' : ''));
    $('#t-total').text(largo(t.total));
  }

  $('#lineas').on('click', '.menos, .mas', function () {
    const $li = $(this).closest('.linea');
    const it = buscar($li.attr('data-id'));
    const nueva = it.cantidad + ($(this).hasClass('mas') ? 1 : -1);
    if (nueva < 1 || nueva > MAX_CANTIDAD) return;

    ocupado($li);
    API.actualizar(it.id, nueva)
      .done(function () { it.cantidad = nueva; pintarTotales(); })
      .fail(function () { avisar('No se pudo cambiar la cantidad. Inténtalo de nuevo.'); })
      .always(function () { actualizarLinea($li, it); });
  });

  $('#lineas').on('click', '.borrar', function () {
    const $li = $(this).closest('.linea');
    const id = $li.attr('data-id');

    ocupado($li);
    API.eliminar(id)
      .done(function () {
        carrito.items = carrito.items.filter((i) => String(i.id) !== String(id));
        pintar();
      })
      .fail(function () {
        actualizarLinea($li, buscar(id));
        avisar('No se pudo eliminar el producto. Inténtalo de nuevo.');
      });
  });

  $('#form-cupon').on('submit', function (e) {
    e.preventDefault();
    const codigo = ($('#cupon').val() || '').trim();
    const $msg = $('#cupon-msg').removeClass('cupon__msg--error');
    if (!codigo) { $msg.addClass('cupon__msg--error').text('Escribe un código.'); return; }

    $msg.text('Comprobando…');
    API.cupon(codigo)
      .done(function (r) { carrito.descuento = r.descuento; pintarTotales(); $msg.text('Cupón aplicado.'); })
      .fail(function () { $msg.addClass('cupon__msg--error').text('Ese código no es válido.'); });
  });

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
    $('.newsletter-mensaje').text(valido ? 'Listo, te hemos apuntado.' : 'Escribe un email válido.');
    if (valido) this.reset();
  });

  cargar();
});