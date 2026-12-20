$(function () {
  const $form = $('#form-datos');
  if (!$form.length) { console.error('datos.js: no existe <form id="form-datos">. Revisa el HTML.'); return; }
  const CLAVE = 'grifo_datos';
  const SIGUIENTE = 'ResumenCompra.html'; // página del resumen (respeta mayúsculas y minúsculas del nombre)
  const irA = (url) => { window.location.href = url; };
  const val = (id) => ($('#' + id).val() || '').trim();

  const reglas = {
    nombre:    (v) => v.length >= 2 ? '' : 'Escribe tu nombre.',
    apellidos: (v) => v.length >= 2 ? '' : 'Escribe tus apellidos.',
    telefono:  (v) => {
      const digitos = v.replace(/\D/g, '');
      return /^[+\d\s().-]+$/.test(v) && digitos.length >= 9 && digitos.length <= 15 ? '' : 'Introduce un teléfono válido.';
    },
    email:     (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Introduce un correo válido.',
    direccion: (v) => v.length >= 5 ? '' : 'Escribe tu dirección (calle y número).',
    pais:      (v) => v ? '' : 'Selecciona un país.',
    ciudad:    (v) => v.length >= 2 ? '' : 'Escribe tu ciudad.',
    cp:        (v) => $('#pais').val() === 'ES'
      ? (/^\d{5}$/.test(v) ? '' : 'El código postal de España tiene 5 dígitos.')
      : (/^[A-Za-z0-9][A-Za-z0-9 -]{2,9}$/.test(v) ? '' : 'Introduce un código postal válido.')
  };

  function validar(id) {
    const texto = reglas[id](val(id));
    $('#e-' + id).text(texto);
    $('#' + id).attr('aria-invalid', texto ? 'true' : 'false');
    return !texto;
  }

  $form.on('focusout', 'input, select', function () {
    if (reglas[this.id] && val(this.id)) validar(this.id);
  });
  $form.on('input change', 'input, select', function () {
    if (!reglas[this.id]) return;
    $('#e-' + this.id).text('');
    $(this).attr('aria-invalid', 'false');
  });
  $('#pais').on('change', function () { if (val('cp')) validar('cp'); });

  try {
    const guardado = JSON.parse(sessionStorage.getItem(CLAVE) || 'null');
    if (guardado) {
      Object.keys(guardado).forEach(function (k) {
        const $c = $('#' + k);
        if (!$c.length) return;
        if ($c.is(':checkbox')) $c.prop('checked', !!guardado[k]);
        else $c.val(guardado[k]);
      });
    }
  } catch (e) {}

  $form.on('submit', function (e) {
    e.preventDefault();
    const $msg = $('#mensaje').removeClass('mensaje--error').empty();

    const resultados = Object.keys(reglas).map(validar); // valida todos, no se detiene en el primero
    if (!resultados.every(Boolean)) {
      $msg.addClass('mensaje--error').text('Revisa los campos marcados.');
      $form.find('[aria-invalid="true"]').first().trigger('focus');
      return;
    }

    const datos = {};
    Object.keys(reglas).concat('extra').forEach((id) => { datos[id] = val(id); });
    datos.newsletter = $('#newsletter').is(':checked');

    try {
      sessionStorage.setItem(CLAVE, JSON.stringify(datos));
      localStorage.setItem('grifo_envio', datos.pais === 'ES' ? 'nacional' : 'internacional');
    } catch (err) {}

    irA(SIGUIENTE);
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
});