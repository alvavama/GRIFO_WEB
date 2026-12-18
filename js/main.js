/* =========================================================
   GRIFO — código común a todas las páginas
   · Lenis sincronizado con GSAP ScrollTrigger
   · Curvas de animación del prototipo de Figma (CustomEase)
   · Menú móvil y enlaces internos con Lenis
   · Animaciones de entrada (toggleActions) y newsletter
   ========================================================= */
(function () {
  'use strict';

  const raiz = document.documentElement;
  const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cabecera = document.getElementById('cabecera');

  gsap.registerPlugin(ScrollTrigger, CustomEase);

  /* Curvas copiadas de Figma (cubic-bezier) */
  CustomEase.create('grifo', 'M0,0 C0.02,0.86 0.58,1 1,1');           // desplazamiento del hero
  CustomEase.create('grifoAncho', 'M0,0 C0.016,1.096 1,0.984 1,1');   // ancho de la caja del hero
  CustomEase.create('grifoSuave', 'M0,0 C0.136,0.678 0.407,0.992 1,1'); // smart animate / dissolve

  /* ---------- Lenis + ScrollTrigger ---------- */
  let lenis = null;

  function iniciarLenis() {
    if (lenis || movimientoReducido.matches) return;
    lenis = new Lenis({ lerp: 0.1, anchors: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(tickLenis);
    gsap.ticker.lagSmoothing(0);
  }

  function pararLenis() {
    if (!lenis) return;
    gsap.ticker.remove(tickLenis);
    lenis.destroy();
    lenis = null;
  }

  function tickLenis(tiempo) {
    if (lenis) lenis.raf(tiempo * 1000);
  }

  iniciarLenis();
  movimientoReducido.addEventListener('change', function (e) {
    if (e.matches) pararLenis();
    else iniciarLenis();
    ScrollTrigger.refresh();
  });

  const altoCabecera = function () {
    return cabecera ? cabecera.offsetHeight : 0;
  };

  /* Desplazamiento suave a un destino (con o sin Lenis) */
  function irA(destino) {
    const objetivo = typeof destino === 'string' ? document.querySelector(destino) : destino;
    if (!objetivo) return;
    if (lenis) {
      lenis.scrollTo(objetivo, { offset: -altoCabecera(), duration: 1.4 });
    } else {
      const y = objetivo.getBoundingClientRect().top + window.scrollY - altoCabecera();
      window.scrollTo({ top: y, behavior: movimientoReducido.matches ? 'auto' : 'smooth' });
    }
  }

  /* ---------- Menú móvil ---------- */
  const botonMenu = document.querySelector('.hamburguesa');
  const menu = document.getElementById('menu-movil');

  function abrirMenu(abrir) {
    if (!botonMenu || !menu) return;
    botonMenu.setAttribute('aria-expanded', String(abrir));
    botonMenu.querySelector('.sr-only').textContent = abrir ? 'Cerrar menú' : 'Abrir menú';
    menu.classList.toggle('is-abierto', abrir);
    if (lenis) abrir ? lenis.stop() : lenis.start();
  }

  if (botonMenu && menu) {
    botonMenu.addEventListener('click', function () {
      abrirMenu(botonMenu.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-abierto')) {
        abrirMenu(false);
        botonMenu.focus();
      }
    });
    window.matchMedia('(min-width: 64rem)').addEventListener('change', function (e) {
      if (e.matches) abrirMenu(false);
    });
  }

  /* ---------- Enlaces internos (#ancla) con Lenis ---------- */
  document.addEventListener('click', function (e) {
    const enlace = e.target.closest('a[href^="#"]');
    if (!enlace) return;
    const id = enlace.getAttribute('href');
    if (id === '#' || id.length < 2) return;
    const objetivo = document.querySelector(id);
    if (!objetivo) return;
    e.preventDefault();
    abrirMenu(false);
    irA(objetivo);
    history.pushState(null, '', id);
  });

  /* Si llegamos con #ancla desde otra página, colocamos el scroll al cargar */
  window.addEventListener('load', function () {
    if (location.hash && document.querySelector(location.hash)) {
      setTimeout(function () { irA(location.hash); }, 100);
    }
  });

  /* ---------- Animaciones de entrada (toggleActions) ---------- */
  const mm = gsap.matchMedia();

  mm.add(
    {
      animar: '(prefers-reduced-motion: no-preference)',
      reducir: '(prefers-reduced-motion: reduce)'
    },
    function (contexto) {
      const elementos = gsap.utils.toArray('[data-revela]');

      if (contexto.conditions.reducir) {
        gsap.set(elementos, { autoAlpha: 1, clearProps: 'transform' });
        return;
      }

      elementos.forEach(function (el) {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 60 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'grifoSuave',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }
  );

  /* ---------- Newsletter (sin envío real) ---------- */
  document.querySelectorAll('.newsletter').forEach(function (form) {
    const mensaje = form.parentElement.querySelector('.newsletter-mensaje');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      const campo = form.querySelector('input[type="email"]');
      if (!campo.checkValidity()) {
        mensaje.textContent = 'Escribe un email válido.';
        campo.focus();
        return;
      }
      mensaje.textContent = '¡Gracias! Te avisaremos de lo próximo que salga del grifo.';
      form.reset();
    });
  });

  /* Herramientas compartidas con el código de cada página */
  window.GRIFO = {
    irA: irA,
    altoCabecera: altoCabecera,
    movimientoReducido: movimientoReducido,
    get lenis() { return lenis; }
  };

  raiz.classList.add('js-listo');
})();
