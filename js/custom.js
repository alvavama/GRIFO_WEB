/* =========================================================
   GRIFO — CUSTOM (packs)
   Mismas librerías que la home: jQuery, AOS y Swiper (+ js/comun.js
   para el menú y la newsletter). Animaciones de CSS con @keyframes.
   En Figma esta página solo anima los botones del menú, así que
   añadimos entradas suaves con AOS, coherentes con la home y la tienda:
   · la foto del pack entra desde la izquierda
   · los bloques de texto suben en cascada
   · las filas de "Qué lleva" aparecen una tras otra
   (los data-aos están en custom.html)
   ========================================================= */
$(function () {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;
  AOS.init({ duration: 800, easing: "ease-out-cubic", once: false, offset: 80, disable: reducido });

  /* ---------- Botón VOLVER ----------
     Lleva a la página desde la que se entró en Custom (un pack de la
     tienda, la home, el resumen de compra...). Igual que en las fichas,
     usamos history.back() para que la tienda conserve sus filtros.
     Si se abrió Custom directamente, el enlace va a la tienda. */
  const $volver = $("#volver");
  let anterior = null;
  try {
    const url = new URL(document.referrer);
    if (url.origin === location.origin && url.pathname !== location.pathname) anterior = url.href;
  } catch (error) {
    // sin referrer (página abierta directamente o en local con file://)
  }
  // Así el enlace también apunta a la página anterior (abrir en pestaña nueva, etc.)
  if (anterior) $volver.attr("href", anterior);

  $volver.on("click", function (evento) {
    // Abriendo los .html en local (file://) el navegador no da referrer:
    // si hay historial, volvemos atrás igualmente
    const hayHistorial = location.protocol === "file:" && history.length > 1;
    // Si se ha pulsado un ancla de la página (#...), atrás solo quitaría el ancla
    if ((anterior && !location.hash) || (hayHistorial && !location.hash)) {
      evento.preventDefault();
      history.back();
    }
  });
});
