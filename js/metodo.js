$(function () {
  const $form = $('#formpago');
  const $mensaje = $('#mensaje');
  const paginafinal = 'finalizar.html';
  const esperafinal = 2200;
  const digitostarjeta = 16;
  const nombres = { apple: 'Apple Pay', google: 'Google Pay', bizum: 'Bizum', paypal: 'PayPal' };
  const solodigitos = (v) => v.replace(/\D/g, '');

  if (leercarrito().length) {
    $("#totalpago").prop("hidden", false).find("strong").text(formatoeuros(calculartotales().total));
  }

  /* BRIEF: MENÚ RESPONSIVE CON JQUERY */
  const $menu = $('.menumovil');
  const $burger = $('.hamburguesa');
  function cerrarmenu() {
    $menu.removeClass('menuabierto');
    $burger.attr('aria-expanded', false);
  }
  $burger.on('click', function () {
    const abierto = $menu.toggleClass('menuabierto').hasClass('menuabierto');
    $(this).attr('aria-expanded', abierto);
  });
  $menu.on('click', 'a', cerrarmenu);
  $(window).on('resize', function () { if (window.innerWidth >= 1024) cerrarmenu(); });
  $(document).on('keydown', function (e) { if (e.key === 'Escape') cerrarmenu(); });

  /* BRIEF: ELEGIR MÉTODO DE PAGO CON JQUERY */
  function mostrarmetodo(valor) {
    $('.metodo').each(function () {
      $(this).toggleClass('metodoactivo', $(this).find('input[name="metodo"]').val() === valor);
    });
    $mensaje.empty().removeClass('mensajeerror');
  }
  $form.on('change', 'input[name="metodo"]', function () { mostrarmetodo(this.value); });

  $('.botonwallet').on('click', function () {
    $('input[name="metodo"][value="' + $(this).data('metodo') + '"]').prop('checked', true).trigger('change');
    $('html, body').animate({ scrollTop: $form.offset().top - 90 }, 300);
  });

  $('#numero').on('input', function () {
    this.value = solodigitos(this.value).slice(0, digitostarjeta).replace(/(.{4})/g, '$1 ').trim();
  });
  $('#mes, #anio, #cvv').on('input', function () { this.value = solodigitos(this.value); });
  $('#mes').on('input', function () { if (this.value.length === 2) $('#anio').trigger('focus'); });
  $('#anio').on('keydown', function (e) {
    if (e.key === 'Backspace' && !this.value) $('#mes').trigger('focus');
  });

  /* BRIEF: VALIDACIÓN DE LA TARJETA CON JQUERY */
  function marcar(campo, texto) {
    $('.error[data-para="' + campo + '"]').text(texto);
    const $campo = campo === 'fecha' ? $('.fecha') : $('#' + campo);
    if (campo === 'fecha') $campo.attr('data-invalido', texto ? 'true' : 'false');
    else $campo.attr('aria-invalid', texto ? 'true' : 'false');
    return !texto;
  }
  function validartarjeta() {
    const num = solodigitos($('#numero').val());
    const mes = +$('#mes').val();
    const anio = $('#anio').val();
    const venceel = new Date(2000 + +anio, mes, 1);

    return [
      marcar('numero', num.length === digitostarjeta ? '' : 'El número de tarjeta tiene ' + digitostarjeta + ' dígitos.'),
      marcar('fecha', !mes || mes > 12 || anio.length < 2 ? 'Indica mes y año (MM/AA).' :
                      venceel <= new Date() ? 'La tarjeta está caducada.' : ''),
      marcar('cvv', $('#cvv').val().length >= 3 ? '' : 'Introduce los 3 o 4 dígitos del código.'),
      marcar('titular', ($('#titular').val() || '').trim().length >= 3 ? '' : 'Escribe el nombre que aparece en la tarjeta.')
    ].every(Boolean);
  }
  $('#numero, #mes, #anio, #cvv, #titular').on('input', function () {
    marcar(this.id === 'mes' || this.id === 'anio' ? 'fecha' : this.id, '');
  });

  /* PAGAR */
  $form.on('submit', function (e) {
    e.preventDefault();
    const metodo = $('input[name="metodo"]:checked').val();
    $mensaje.removeClass('mensajeerror').empty();

    if (!leercarrito().length) {
      $mensaje.addClass("mensajeerror").text("Tu carrito está vacío.");
      return;
    }
    if (!metodo) {
      $mensaje.addClass('mensajeerror').text('Elige un método de pago.');
      return;
    }
    if (metodo === 'tarjeta' && !validartarjeta()) {
      $mensaje.addClass('mensajeerror').text('Revisa los campos marcados.');
      $form.find('[aria-invalid="true"], .fecha[data-invalido="true"] input').first().trigger('focus');
      return;
    }

    $('button.finalizar').prop('disabled', true);
    $mensaje.text(metodo === 'tarjeta' ? 'Procesando el pago…' : 'Abriendo ' + nombres[metodo] + '…');

    setTimeout(function () {
      vaciarcarrito();
      sessionStorage.setItem('pedido', 'confirmado');
      $('.botonespago').hide();
      $mensaje.text('Pedido confirmado. Te hemos enviado el resumen por email.');
      setTimeout(function () { window.location.replace(paginafinal); }, esperafinal);
    }, 1200);
  });

  /* NEWSLETTER */
  $('.newsletter').on('submit', function (e) {
    e.preventDefault();
    const email = ($(this).find('input[type="email"]').val() || '').trim();
    const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    $('.mensajenewsletter').text(valido ? '¡Gracias! Te avisaremos de lo próximo que salga del grifo.' : 'Escribe un email válido.');
    if (valido) this.reset();
  });
});