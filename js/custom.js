/* =========================================================
   GRIFO — CUSTOM (packs)
   Necesita jQuery, AOS y js/comun.js (menú y newsletter)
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
});
