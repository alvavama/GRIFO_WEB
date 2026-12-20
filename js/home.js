$(function () {

  /* BRIEF: LIBRERÍA AOS (ANIMACIONES AL BAJAR) */
  AOS.init({ duration: 900, easing: "ease-out-cubic", once: false, offset: 80 });

  /* BRIEF: LIBRERÍA SWIPER (CERVEZAS POPULARES) */
  const nombrescervezas = ["PUNK IPA", "WINGMAN", "HAZY JANE"];
  const pasoruleta = [3, 2, 1];
  const $ruleta = $(".ruleta");
  const $nombres = $(".nombres");
  const $textos = $(".textos [data-texto]");
  let anterior = 0;

  function moverruleta(i) {
    const paso = i === 0 && anterior === nombrescervezas.length - 1 ? 0 : pasoruleta[i];
    $ruleta.css("--paso", paso);
    if (paso === 0) {
      $ruleta.one("transitionend", function () {
        $ruleta.addClass("ruletaquieta").css("--paso", 3);
        void $ruleta[0].offsetHeight;
        $ruleta.removeClass("ruletaquieta");
      });
    }
    $nombres.attr("aria-label", nombrescervezas[i]);
  }

  function cambiarcerveza(i) {
    if (i === anterior) return;
    $textos.each(function (n) {
      $(this).toggleClass("textooculto", n !== i);
    });
    moverruleta(i);
    anterior = i;
  }

  const carrusel = new Swiper(".fotospopulares", {
    effect: "fade",
    fadeEffect: { crossFade: true },
    speed: 300,
    rewind: true,
    allowTouchMove: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    pagination: {
      el: ".puntos",
      clickable: true,
      bulletClass: "punto",
      bulletActiveClass: "puntoactivo",
      modifierClass: "puntos",
      renderBullet: function (i, clase) {
        return '<button type="button" class="' + clase + '" aria-label="Ver ' + nombrescervezas[i] + '"></button>';
      }
    },
    a11y: {
      prevSlideMessage: "Cerveza anterior",
      nextSlideMessage: "Cerveza siguiente",
      paginationBulletMessage: "Ver cerveza {{index}}"
    },
    on: {
      slideChange: function (swiper) { cambiarcerveza(swiper.realIndex); }
    }
  });

  if (carrusel.autoplay && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entradas) {
      if (entradas[0].isIntersecting) carrusel.autoplay.start();
      else carrusel.autoplay.stop();
    }).observe(document.getElementById("populares"));
  }

  /* BRIEF: MAPA DE CERVECERÍAS CON JQUERY */
  const $marco = $(".googlemaps");
  const $items = $(".bar");

  function urlmapa(busqueda, zoom) {
    return "https://maps.google.com/maps?q=" + encodeURIComponent(busqueda) + "&z=" + zoom + "&hl=es&output=embed";
  }

  function marcaractiva(item) {
    $items.each(function () {
      const activo = this === item;
      $(this).toggleClass("baractivo", activo).attr("aria-pressed", String(activo));
    });
  }

  $items.on("click", function () {
    marcaractiva(this);
    $marco.attr({
      src: urlmapa(this.dataset.q, 16),
      title: "Mapa de Google: " + $(this).find(".nombrebar").text()
    });
  });

  $(".vertodas").on("click", function () {
    marcaractiva(null);
    $marco.attr({
      src: urlmapa("cervecerías artesanas, Madrid", 13),
      title: "Mapa de Google: cervecerías artesanas en Madrid"
    });
    document.getElementById("cervecerias").scrollIntoView({ behavior: "smooth" });
  });
});
