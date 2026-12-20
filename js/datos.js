$(function () {
  const $form = $('#formdatos');
  if (!$form.length) { console.error('datos.js: no existe <form id="formdatos">. Revisa el HTML.'); return; }
  const clavedatos = 'datoscliente';
  const paginasiguiente = 'metodopago.html';
  const ira = (url) => { window.location.href = url; };
  const val = (id) => ($('#' + id).val() || '').trim();

  /* BRIEF: VALIDACIÓN DEL FORMULARIO CON JQUERY */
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
    $('#error' + id).text(texto);
    $('#' + id).attr('aria-invalid', texto ? 'true' : 'false');
    return !texto;
  }

  $form.on('focusout', 'input, select', function () {
    if (reglas[this.id] && val(this.id)) validar(this.id);
  });
  $form.on('input change', 'input, select', function () {
    if (!reglas[this.id]) return;
    $('#error' + this.id).text('');
    $(this).attr('aria-invalid', 'false');
  });
  $('#pais').on('change', function () { if (val('cp')) validar('cp'); });

  try {
    const guardado = JSON.parse(sessionStorage.getItem(clavedatos) || 'null');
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
    const $msg = $('#mensaje').removeClass('mensajeerror').empty();

    const resultados = Object.keys(reglas).map(validar);
    if (!resultados.every(Boolean)) {
      $msg.addClass('mensajeerror').text('Revisa los campos marcados.');
      $form.find('[aria-invalid="true"]').first().trigger('focus');
      return;
    }

    const datos = {};
    Object.keys(reglas).concat('extra').forEach((id) => { datos[id] = val(id); });
    datos.newsletter = $('#newsletter').is(':checked');

    try {
      sessionStorage.setItem(clavedatos, JSON.stringify(datos));
      localStorage.setItem('envio', datos.pais === 'ES' ? 'nacional' : 'internacional');
    } catch (err) {}

    ira(paginasiguiente);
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
});