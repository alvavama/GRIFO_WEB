/* =========================================================
   GRIFO — HOME
   1. Hero fijado (pin) con timeline que avanza con el scroll (scrub)
   2. Carrusel de cervezas populares (cada 3 s, como el prototipo)
   3. Mapa de cervecerías: pines, listado, filtros y zoom
   ========================================================= */
(function () {
  'use strict';

  const G = window.GRIFO;
  const mm = gsap.matchMedia();
  const DISENO = 1728; // ancho del frame HOME_DESKTOP en Figma
  const u = function () { return window.innerWidth / DISENO; };

  /* ---------------------------------------------------------
     1. HERO
     En Figma la animación dura 6 s y tiene tres "saltos":
     los dos paneles se desplazan -285, -596 y -899 px mientras
     la caja del texto encoge de 1163 a 878, 567 y 264 px.
     Aquí cada salto se reproduce al hacer scroll.
     --------------------------------------------------------- */
  mm.add('(min-width: 64rem) and (prefers-reduced-motion: no-preference)', function () {
    const paneles = ['.hero-negro', '.hero-brewdog'];
    const pasos = [
      { x: -285, ancho: 878, pausa: 0.179 },
      { x: -596, ancho: 567, pausa: 0.178 },
      { x: -899, ancho: 264, pausa: 0.167 }
    ];

    const tl = gsap.timeline({
      defaults: { ease: 'grifo' },
      scrollTrigger: {
        trigger: '#inicio',
        start: function () { return 'top ' + G.altoCabecera() + 'px'; },
        end: function () { return '+=' + Math.round(window.innerHeight * 2.4); },
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        refreshPriority: 1, // se calcula antes que el resto: el pin desplaza todo lo de abajo
        invalidateOnRefresh: true
      }
    });

    tl.to({}, { duration: 0.119 }); // pausa inicial (0 → 11,9 %)

    pasos.forEach(function (paso) {
      tl.to(paneles, { x: function () { return paso.x * u(); }, duration: 0.119 })
        .to('.hero-caja', { width: function () { return paso.ancho * u(); }, duration: 0.119, ease: 'grifoAncho' }, '<')
        .to({}, { duration: paso.pausa });
    });

    // La lata central se desliza un poco durante la primera mitad
    tl.to('.hero-lata-2', {
      x: function () { return -83 * u(); },
      y: function () { return -16 * u(); },
      duration: 0.5365,
      ease: 'none'
    }, 0);

    // Entrada al cargar: el texto y el botón suben
    gsap.fromTo('.hero-caja > *', { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'grifoSuave', stagger: 0.12, delay: 0.2 });
  });

  /* ---------------------------------------------------------
     2. CERVEZAS POPULARES
     AFTER_DELAY 3 s → cambio de variante en 0,3 s:
     foto (dissolve), textos (dissolve), puntos y ruleta de nombres.
     --------------------------------------------------------- */
  const tarjetas = gsap.utils.toArray('.populares-fotos .cerveza');
  const textos = gsap.utils.toArray('.textos [data-texto]');
  const puntos = document.querySelector('.puntos-img');
  const ruleta = document.querySelector('.ruleta');
  const nombresVisibles = ruleta ? ruleta.children : [];
  const NOMBRES = ['PUNK IPA', 'WINGMAN', 'HAZY JANE'];
  // posición de la ruleta para cada cerveza (la lista baja como en el prototipo)
  const PASO_RULETA = [3, 2, 1];

  let actual = 0;
  let temporizador = null;

  function mostrarTarjeta(i, inmediato) {
    tarjetas.forEach(function (t, n) {
      const activa = n === i;
      t.inert = !activa;
      t.setAttribute('aria-hidden', String(!activa));
      gsap.to(t, {
        autoAlpha: activa ? 1 : 0,
        duration: inmediato ? 0 : 0.3,
        ease: 'grifoSuave',
        zIndex: activa ? 2 : 1
      });
    });
    textos.forEach(function (p, n) {
      gsap.to(p, { autoAlpha: n === i ? 1 : 0, duration: inmediato ? 0 : 0.3, ease: 'grifoSuave' });
    });
    if (puntos) puntos.src = puntos.dataset.srcBase + (i + 1) + '.svg';
  }

  function moverRuleta(i) {
    if (!ruleta) return;
    // Al volver a la primera cerveza llegamos al duplicado de arriba (paso 0)
    // y, al terminar la transición, saltamos sin animar al original (paso 3).
    const paso = i === 0 && actual === 2 ? 0 : PASO_RULETA[i];
    ruleta.style.setProperty('--paso', paso);
    nombresVisibles[nombresVisibles.length - 1].textContent = NOMBRES[0];
    if (paso === 0) {
      ruleta.addEventListener('transitionend', function salto() {
        ruleta.classList.add('sin-transicion');
        ruleta.style.setProperty('--paso', 3);
        void ruleta.offsetHeight;
        ruleta.classList.remove('sin-transicion');
        ruleta.removeEventListener('transitionend', salto);
      });
    }
    ruleta.closest('.nombres').setAttribute('aria-label', NOMBRES[i]);
  }

  function irACerveza(i, inmediato) {
    if (i === actual && !inmediato) return;
    mostrarTarjeta(i, inmediato);
    moverRuleta(i);
    actual = i;
  }

  function siguiente() {
    irACerveza((actual + 1) % tarjetas.length);
    programar();
  }

  function programar() {
    detener();
    if (G.movimientoReducido.matches) return; // sin cambios automáticos
    temporizador = gsap.delayedCall(3, siguiente);
  }

  function detener() {
    if (temporizador) temporizador.kill();
    temporizador = null;
  }

  if (tarjetas.length) {
    irACerveza(0, true);
    ruleta.closest('.nombres').setAttribute('aria-label', NOMBRES[0]);

    // Solo rota mientras la sección está en pantalla
    ScrollTrigger.create({
      trigger: '#populares',
      start: 'top bottom',
      end: 'bottom top',
      onToggle: function (self) { self.isActive ? programar() : detener(); }
    });

    // Pausa al pasar el ratón por la lata (para poder pulsar "Ir")
    const zonaFotos = document.querySelector('.populares-fotos');
    zonaFotos.addEventListener('mouseenter', detener);
    zonaFotos.addEventListener('mouseleave', programar);
    zonaFotos.addEventListener('focusin', detener);
    zonaFotos.addEventListener('focusout', programar);

    document.querySelectorAll('.puntos [data-ir]').forEach(function (boton) {
      boton.addEventListener('click', function () {
        irACerveza(Number(boton.dataset.ir));
        programar();
      });
    });
  }

  /* ---------------------------------------------------------
     3. MAPA DE CERVECERÍAS
     --------------------------------------------------------- */
  const mapa = document.querySelector('.mapa');
  if (mapa) {
    const capa = mapa.querySelector('.mapa-capa');
    const pines = Array.from(mapa.querySelectorAll('.mapa-pin'));
    const items = Array.from(document.querySelectorAll('.cerveceria'));
    const halo = mapa.querySelector('.mapa-halo');
    const tooltip = mapa.querySelector('.mapa-tooltip');
    const chips = Array.from(mapa.querySelectorAll('.chip'));
    let zoom = 1;

    const leerVar = function (el, nombre) {
      return parseFloat(el.style.getPropertyValue(nombre));
    };

    function activar(id) {
      const pin = pines.find(function (p) { return p.dataset.id === id; });
      const item = items.find(function (it) { return it.dataset.id === id; });
      if (!pin || !item) return;

      pines.forEach(function (p) { p.classList.toggle('is-activo', p === pin); });
      items.forEach(function (it) {
        const activo = it === item;
        it.classList.toggle('is-activa', activo);
        it.setAttribute('aria-pressed', String(activo));
      });

      const x = leerVar(pin, '--x');
      const y = leerVar(pin, '--y');
      halo.style.setProperty('--x', x - 31);
      halo.style.setProperty('--y', y - 31);

      // El tooltip va a la derecha del pin; si no cabe, a la izquierda
      const aLaIzquierda = x > 900;
      tooltip.style.setProperty('--x', aLaIzquierda ? x - 26 : x + 74);
      tooltip.style.setProperty('--y', y - 15);
      tooltip.style.translate = aLaIzquierda ? '-100% 0' : '0 0';

      tooltip.querySelector('.tooltip-titulo').textContent = id + ' · ' + item.querySelector('.cerveceria-nombre').textContent;
      tooltip.querySelector('.tooltip-barrio').textContent = item.querySelector('.cerveceria-barrio').textContent;
      tooltip.querySelector('.tooltip-texto').textContent = item.dataset.desc;
      tooltip.hidden = false;
    }

    pines.forEach(function (pin) {
      pin.addEventListener('click', function () { activar(pin.dataset.id); });
    });
    items.forEach(function (item) {
      item.addEventListener('click', function () { activar(item.dataset.id); });
    });

    function filtrar(tipo) {
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.filtro === tipo)); });
      items.forEach(function (item) {
        const visible = tipo === 'todas' || item.dataset.tipo === tipo;
        item.parentElement.hidden = !visible;
        item.hidden = !visible;
        const pin = pines.find(function (p) { return p.dataset.id === item.dataset.id; });
        pin.classList.toggle('is-oculto', !visible);
        gsap.to(pin, { autoAlpha: visible ? 1 : 0, scale: visible ? 1 : 0.4, duration: 0.3, ease: 'grifoSuave' });
        pin.tabIndex = visible ? 0 : -1;
      });
      const activo = items.find(function (it) { return it.classList.contains('is-activa'); });
      if (!activo || activo.hidden) {
        const primero = items.find(function (it) { return !it.hidden; });
        if (primero) activar(primero.dataset.id);
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () { filtrar(chip.dataset.filtro); });
    });

    mapa.querySelectorAll('.mapa-zoom').forEach(function (boton) {
      boton.addEventListener('click', function () {
        zoom = gsap.utils.clamp(1, 2, zoom + Number(boton.dataset.zoom) * 0.25);
        // Acercamos hacia el pin activo
        const pin = pines.find(function (p) { return p.classList.contains('is-activo'); });
        capa.style.transformOrigin =
          (leerVar(pin, '--x') + 24) / 13.06 + '% ' + (leerVar(pin, '--y') + 30) / 10.52 + '%';
        capa.style.scale = zoom;
      });
    });

    document.querySelector('.ver-todas').addEventListener('click', function () {
      filtrar('todas');
      zoom = 1;
      capa.style.scale = 1;
      G.irA('#cervecerias');
    });

    // Entrada de los pines y del listado al llegar al mapa
    mm.add('(prefers-reduced-motion: no-preference)', function () {
      gsap.fromTo(pines, { y: -40, autoAlpha: 0 }, {
        y: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: 'back.out(2)',
        stagger: 0.12,
        scrollTrigger: { trigger: mapa, start: 'top 70%', toggleActions: 'play none none reverse' }
      });
      gsap.fromTo(items, { x: 60, autoAlpha: 0 }, {
        x: 0,
        autoAlpha: 1,
        duration: 0.7,
        ease: 'grifoSuave',
        stagger: 0.1,
        scrollTrigger: { trigger: mapa, start: 'top 70%', toggleActions: 'play none none reverse' }
      });
    });
  }

  // Los ScrollTrigger de main.js se crearon antes que el pin del hero:
  // los reordenamos para que tengan en cuenta su espacio.
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
})();
