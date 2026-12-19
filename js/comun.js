/* =========================================================
   Cabecera y pie: menú responsive y newsletter (jQuery)
   ========================================================= */
$(function () {
  const $boton = $('.hamburguesa');
  const $menu = $('#menu-movil');

  function abrirMenu(abrir) {
    $menu.toggleClass('menu-movil--abierto', abrir);
    $boton.attr({
      'aria-expanded': String(abrir),
      'aria-label': abrir ? 'Cerrar menú' : 'Abrir menú'
    });
  }

  $boton.on('click', function () {
    abrirMenu($boton.attr('aria-expanded') !== 'true');
  });

  $(document).on('keydown', function (evento) {
    if (evento.key === 'Escape' && $boton.attr('aria-expanded') === 'true') {
      abrirMenu(false);
      $boton.trigger('focus');
    }
  });

  // Newsletter: solo valida el email, no hay envío real
  $('.newsletter').on('submit', function (evento) {
    evento.preventDefault();
    const campo = $(this).find('input')[0];
    const valido = campo.checkValidity();
    $('.newsletter-mensaje').text(valido
      ? '¡Gracias! Te avisaremos de lo próximo que salga del grifo.'
      : 'Escribe un email válido.');
    if (valido) this.reset();
    else campo.focus();
  });
});
