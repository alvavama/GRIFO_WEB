$(function () {
  /* BRIEF: MENÚ RESPONSIVE CON JQUERY */
  const $boton = $(".hamburguesa");
  const $menu = $("#menumovil");

  function abrirmenu(abrir) {
    $menu.toggleClass("menuabierto", abrir);
    $boton.attr({
      "aria-expanded": String(abrir),
      "aria-label": abrir ? "Cerrar menú" : "Abrir menú",
    });
    $boton.find("i").toggleClass("fa-bars", !abrir).toggleClass("fa-xmark", abrir);
  }

  $boton.on("click", function () {
    abrirmenu($boton.attr("aria-expanded") !== "true");
  });

  $(document).on("keydown", function (evento) {
    if (evento.key === "Escape" && $boton.attr("aria-expanded") === "true") {
      abrirmenu(false);
      $boton.trigger("focus");
    }
  });

  /* NEWSLETTER */
  $(".newsletter").on("submit", function (evento) {
    evento.preventDefault();
    const campo = $(this).find("input")[0];
    const valido = campo.checkValidity();
    $(".mensajenewsletter").text(
      valido
        ? "¡Gracias! Te avisaremos de lo próximo que salga del grifo."
        : "Escribe un email válido.",
    );
    if (valido) this.reset();
    else campo.focus();
  });

  /* BRIEF: BOTÓN DESLIZA CON JQUERY */
  const tiempodesliza = 950;

  $(".deslizatienda, .deslizacatalogo").on("click", function (evento) {
    evento.preventDefault();
    const seccion = this.hash;
    const destino = $(seccion).offset().top - $(".cabecera").outerHeight();
    $("html")
      .stop()
      .animate({ scrollTop: destino }, tiempodesliza, "swing", () => {
        location.hash = seccion;
      });
  });
  $(window).on("wheel touchstart keydown mousedown", () => $("html").stop());
});
