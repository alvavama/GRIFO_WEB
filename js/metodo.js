$(function () {
  const $form = $('#form-pago');
  const $mensaje = $('#mensaje');
  const nombres = { apple: 'Apple Pay', google: 'Google Pay', bizum: 'Bizum', paypal: 'PayPal' };
  const soloDigitos = (v) => v.replace(/\D/g, '');

  // Total de la cesta, con el envío del país elegido (js/carrito.js)
  if (leerCarrito().length) {
    $("#total-pago").prop("hidden", false).find("strong").text(formatoEuros(calcularTotales().total));
  }

  const $menu = $('.menu-movil');
  const $burger = $('.hamburguesa');
  function cerrarMenu() {
    $menu.removeClass('menu-movil--abierto');
    $burger.attr('aria-expanded', false);
  }
  $burger.on('click', function () {
    const abierto = $menu.toggleClass('menu-movil--abierto').hasClass('menu-movil--abierto');
    $(this).attr('aria-expanded', abierto);
  });
  $menu.on('click', 'a', cerrarMenu);
  $(window).on('resize', function () { if (window.innerWidth >= 768) cerrarMenu(); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape') cerrarMenu(); });

  function mostrarMetodo(valor) {
    $('.metodo').each(function () {
      $(this).toggleClass('metodo--activo', $(this).find('input[name="metodo"]').val() === valor);
    });
    $mensaje.empty().removeClass('mensaje--error');
  }
  $form.on('change', 'input[name="metodo"]', function () { mostrarMetodo(this.value); });

  $('.wallet').on('click', function () {
    $('input[name="metodo"][value="' + $(this).data('metodo') + '"]').prop('checked', true).trigger('change');
    $('html, body').animate({ scrollTop: $form.offset().top - 90 }, 300);
  });

  $('#numero').on('input', function () {
    this.value = soloDigitos(this.value).slice(0, 19).replace(/(.{4})/g, '$1 ').trim();
  });
  $('#mes, #anio, #cvv').on('input', function () { this.value = soloDigitos(this.value); });
  $('#mes').on('input', function () { if (this.value.length === 2) $('#anio').trigger('focus'); });
  $('#anio').on('keydown', function (e) {
    if (e.key === 'Backspace' && !this.value) $('#mes').trigger('focus');
  });

  function luhn(num) {
    let suma = 0, doble = false;
    for (let i = num.length - 1; i >= 0; i--) {
      let n = +num[i];
      if (doble && (n *= 2) > 9) n -= 9;
      suma += n;
      doble = !doble;
    }
    return suma % 10 === 0;
  }
  function marcar(campo, texto) {
    $('.error[data-para="' + campo + '"]').text(texto);
    const $campo = campo === 'fecha' ? $('.fecha') : $('#' + campo);
    if (campo === 'fecha') $campo.attr('data-invalido', texto ? 'true' : 'false');
    else $campo.attr('aria-invalid', texto ? 'true' : 'false');
    return !texto;
  }
  function validarTarjeta() {
    const num = soloDigitos($('#numero').val());
    const mes = +$('#mes').val();
    const anio = $('#anio').val();
    const venceEl = new Date(2000 + +anio, mes, 1); // primer día del mes siguiente

    return [
      marcar('numero', num.length >= 13 && luhn(num) ? '' : 'El número de tarjeta no es válido.'),
      marcar('fecha', !mes || mes > 12 || anio.length < 2 ? 'Indica mes y año (MM/AA).' :
                      venceEl <= new Date() ? 'La tarjeta está caducada.' : ''),
      marcar('cvv', $('#cvv').val().length >= 3 ? '' : 'Introduce los 3 o 4 dígitos del código.'),
      marcar('titular', ($('#titular').val() || '').trim().length >= 3 ? '' : 'Escribe el nombre que aparece en la tarjeta.')
    ].every(Boolean);
  }
  $('#numero, #mes, #anio, #cvv, #titular').on('input', function () {
    marcar(this.id === 'mes' || this.id === 'anio' ? 'fecha' : this.id, '');
  });

  $form.on('submit', function (e) {
    e.preventDefault();
    const metodo = $('input[name="metodo"]:checked').val();
    $mensaje.removeClass('mensaje--error').empty();

    if (!leerCarrito().length) {
      $mensaje.addClass("mensaje--error").text("Tu carrito está vacío.");
      return;
    }
    if (!metodo) {
      $mensaje.addClass('mensaje--error').text('Elige un método de pago.');
      return;
    }
    if (metodo === 'tarjeta' && !validarTarjeta()) {
      $mensaje.addClass('mensaje--error').text('Revisa los campos marcados.');
      $form.find('[aria-invalid="true"], .fecha[data-invalido="true"] input').first().trigger('focus');
      return;
    }

    const $btn = $('.finalizar').prop('disabled', true);
    $mensaje.text(metodo === 'tarjeta' ? 'Procesando el pago…' : 'Abriendo ' + nombres[metodo] + '…');

   
    setTimeout(function () {
      vaciarCarrito();
      $btn.hide();
      $mensaje.text('Pedido confirmado. Te hemos enviado el resumen por email.');
    }, 1200);
  });

  $('.newsletter').on('submit', function (e) {
    e.preventDefault();
    const email = ($(this).find('input[type="email"]').val() || '').trim();
    const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $('.newsletter-mensaje').text(valido ? 'Listo, te hemos apuntado.' : 'Escribe un email válido.');
    if (valido) this.reset();
  });
});