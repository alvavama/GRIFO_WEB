/* =========================================================
   GRIFO — HOME
   Necesita jQuery, AOS, Swiper y js/comun.js (menú y newsletter)
   La animación del hero va en CSS (@keyframes, css/styles.css).
   1. Aparición al bajar (AOS)
   2. Carrusel de cervezas populares (Swiper, cada 3 s como el prototipo)
   3. Mapa de cervecerías: iframe de Google Maps + listado
   ========================================================= */
$(function () {
  const reducido = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Aparición al bajar (AOS) ---------- */
  // once: false → se repite al subir y volver a bajar, igual que en la tienda
  AOS.init({ duration: 900, easing: "ease-out-cubic", once: false, offset: 80, disable: reducido });

  /* ---------- 2. Cervezas populares (Swiper) ---------- */
  const NOMBRES = ["PUNK IPA", "WINGMAN", "HAZY JANE"];
  // Posición de la ruleta de nombres para cada cerveza (la lista baja como en el prototipo)
  const PASO_RULETA = [3, 2, 1];
  const $ruleta = $(".ruleta");
  const $nombres = $(".nombres");
  const $textos = $(".textos [data-texto]");
  let anterior = 0;

  function moverRuleta(i) {
    // Al volver a la primera cerveza llegamos al duplicado de arriba (paso 0)
    // y, al terminar la transición, saltamos sin animar al original (paso 3).
    const paso = i === 0 && anterior === NOMBRES.length - 1 ? 0 : PASO_RULETA[i];
    $ruleta.css("--paso", paso);
    if (paso === 0) {
      $ruleta.one("transitionend", function () {
        $ruleta.addClass("ruleta--sin-transicion").css("--paso", 3);
        void $ruleta[0].offsetHeight; // fuerza el repintado antes de devolver la transición
        $ruleta.removeClass("ruleta--sin-transicion");
      });
    }
    $nombres.attr("aria-label", NOMBRES[i]);
  }

  function cambiarCerveza(i) {
    if (i === anterior) return;
    $textos.each(function (n) {
      $(this).toggleClass("texto--oculto", n !== i);
    });
    moverRuleta(i);
    anterior = i;
  }

  const carrusel = new Swiper(".populares__fotos", {
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: reducido ? 0 : 300,
    rewind: true, // de la última vuelve a la primera
    allowTouchMove: true,
    autoplay: reducido ? false : {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true // pausa al pasar el ratón para poder pulsar "Ir"
    },
    pagination: {
      el: ".puntos",
      clickable: true,
      bulletClass: "punto",
      bulletActiveClass: "punto--activo",
      modifierClass: "puntos--", // así no se aplican los estilos de posición de Swiper
      renderBullet: function (i, clase) {
        return '<button type="button" class="' + clase + '" aria-label="Ver ' + NOMBRES[i] + '"></button>';
      }
    },
    a11y: {
      prevSlideMessage: "Cerveza anterior",
      nextSlideMessage: "Cerveza siguiente",
      paginationBulletMessage: "Ver cerveza {{index}}"
    },
    on: {
      slideChange: function (swiper) { cambiarCerveza(swiper.realIndex); }
    }
  });

  // Solo rota mientras la sección está en pantalla
  if (carrusel.autoplay && !reducido && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
      if (entradas[0].isIntersecting) carrusel.autoplay.start();
      else carrusel.autoplay.stop();
    }).observe(document.getElementById("populares"));
  }

  /* ---------- 3. Mapa de cervecerías ----------
     Sin clave de API, el iframe de Google Maps marca un sitio
     (o una búsqueda) a la vez: muestra la cervecería activa
     y "Ver todas" busca las cervecerías artesanas de Madrid. */
  const $marco = $(".mapa__iframe");
  const $items = $(".cerveceria");

  function urlMapa(busqueda, zoom) {
    return "https://maps.google.com/maps?q=" + encodeURIComponent(busqueda) + "&z=" + zoom + "&hl=es&output=embed";
  }

  function marcarActiva(item) {
    $items.each(function () {
      const activo = this === item;
      $(this).toggleClass("cerveceria--activa", activo).attr("aria-pressed", String(activo));
    });
  }

  $items.on("click", function () {
    marcarActiva(this);
    $marco.attr({
      src: urlMapa(this.dataset.q, 16),
      title: "Mapa de Google: " + $(this).find(".cerveceria__nombre").text()
    });
  });

  $(".ver-todas").on("click", function () {
    marcarActiva(null);
    $marco.attr({
      src: urlMapa("cervecerías artesanas, Madrid", 13),
      title: "Mapa de Google: cervecerías artesanas en Madrid"
    });
    document.getElementById("cervecerias").scrollIntoView({ behavior: reducido ? "auto" : "smooth" });
  });
});
