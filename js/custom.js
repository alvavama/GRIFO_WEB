/* =========================================================
   GRIFO — CUSTOM (packs)
   En Figma esta página solo anima los botones del menú, así que
   añadimos entradas suaves coherentes con la HOME:
   · la caja del pack entra al llegar a la sección (toggleActions)
   · las filas de "Qué lleva" aparecen en cascada
   · la caja flota un poco con el scroll (scrub)
   ========================================================= */
(function () {
  'use strict';

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', function () {
    gsap.utils.toArray('.pack').forEach(function (seccion) {
      const imagen = seccion.querySelector('.pack-img');
      const info = seccion.querySelector('.pack-info');
      const filas = seccion.querySelectorAll('[data-fila]');

      const entrada = gsap.timeline({
        defaults: { ease: 'grifoSuave' },
        scrollTrigger: {
          trigger: seccion,
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      });

      entrada
        .from(imagen, { xPercent: -12, rotate: -4, autoAlpha: 0, duration: 1.1 })
        .from(info.children, { y: 50, autoAlpha: 0, duration: 0.8, stagger: 0.12 }, '<0.15')
        .from(filas, { x: 40, autoAlpha: 0, duration: 0.5, stagger: 0.08 }, '<0.3');

      gsap.fromTo(
        imagen,
        { yPercent: 4 },
        {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: { trigger: seccion, start: 'top bottom', end: 'bottom top', scrub: true }
        }
      );
    });
  });
})();
