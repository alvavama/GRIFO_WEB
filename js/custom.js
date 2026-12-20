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

  /* ---------- Personalización del packaging ----------
     Cada pack tiene su campo de nombre y sus dos colores:
     · lo que se escribe aparece en la caja tras "BREWDOG PARA"
     · el color cambia entre las dos fotos del pack (fundido en CSS) */
  $(".pack").each(function () {
    const $pack = $(this);
    const $packaging = $pack.find(".packaging");
    const $nombre = $pack.find(".packaging__nombre");
    const $texto = $pack.find(".packaging__texto");
    const $input = $pack.find(".personaliza__input");

    // Si el nombre es largo, la letra se hace más pequeña para que quepa en su hueco
    function ajustar() {
      $nombre.css({ "--escala": 1, "max-width": "none" });
      const natural = $nombre[0].offsetWidth; // lo que mediría sin límite
      $nombre.css("max-width", "");
      const hueco = $nombre[0].offsetWidth; // lo que mide como mucho (--ancho)
      if (natural > hueco) $nombre.css("--escala", (hueco / natural).toFixed(3));
    }

    function escribir() {
      const valor = $input.val().trim();
      const estabaVacio = $nombre.hasClass("packaging__nombre--vacio");
      $texto.text(valor || "TU NOMBRE");
      $nombre.toggleClass("packaging__nombre--vacio", !valor);
      // Al empezar a escribir, el nombre se estampa en la caja
      if (valor && estabaVacio) {
        $texto.removeClass("packaging__texto--estampa");
        void $texto[0].offsetWidth; // reinicia la animación
        $texto.addClass("packaging__texto--estampa");
      }
      ajustar();
    }

    $input.on("input", escribir);
    $pack.find('input[type="radio"]').on("change", function () {
      $packaging.attr("data-color", this.value);
    });

    // Al volver con "atrás" el navegador puede recordar lo escrito y el color
    $packaging.attr("data-color", $pack.find('input[type="radio"]:checked').val());
    $nombre.addClass("packaging__nombre--vacio");
    escribir();
    $(window).on("resize", ajustar);
    if (document.fonts) document.fonts.ready.then(ajustar);
  });

  /* ---------- Compra: mismo proceso que la tienda ----------
     Como en las fichas de la tienda (js/packs.js):
     · +/- elige la cantidad (de 1 a CANTIDAD_MAXIMA) y el total se recalcula
     · COMPRAR PACK lo guarda en el carrito (js/carrito.js), sale el aviso y
       aparece la cesta, que lleva al resumen de compra (ResumenCompra.html)
     Cada personalización (nombre + color) es una línea distinta del carrito */
  let esperaAviso = null;
  function avisar(texto) {
    clearTimeout(esperaAviso);
    $("#aviso").text(texto).addClass("aviso--visible");
    esperaAviso = setTimeout(() => $("#aviso").removeClass("aviso--visible"), 3000);
  }

  // Cesta de abajo a la derecha: suma las unidades de todos los packs
  function pintarCesta(conSalto) {
    const total = leerCarrito().reduce((suma, linea) => suma + linea.cantidad, 0);
    $("#cesta-cantidad").text(total);
    const $cesta = $("#cesta").toggleClass("cesta--visible", total > 0).removeClass("cesta--salto");
    if (conSalto) {
      void $cesta[0].offsetWidth; // repite la animación aunque se pulse seguido
      $cesta.addClass("cesta--salto");
    }
  }

  function anadirAlCarrito(producto, cantidad) {
    const carrito = leerCarrito();
    const linea = carrito.find((item) => item.id === producto.id);
    // Si con lo que ya hay se pasa del máximo, añade solo lo que cabe
    const hueco = CANTIDAD_MAXIMA - (linea ? linea.cantidad : 0);
    if (hueco <= 0) {
      avisar(`Ya tienes el máximo de ${CANTIDAD_MAXIMA} × ${producto.nombre}`);
      return;
    }
    const anadidos = Math.min(cantidad, hueco);
    if (linea) linea.cantidad += anadidos;
    else carrito.push({ ...producto, cantidad: anadidos });
    try {
      guardarCarrito(carrito);
      pintarCesta(true);
      const tope = anadidos < cantidad ? ` (máximo ${CANTIDAD_MAXIMA})` : "";
      avisar(`Añadido al carrito: ${anadidos} × ${producto.nombre}${tope}`);
    } catch (error) {
      avisar("No se ha podido guardar en el carrito");
    }
  }

  $(".pack").each(function () {
    const $pack = $(this);
    const datos = $pack.data(); // data-id, data-nombre, data-precio, data-latas
    let cantidad = 1;

    function cambiarCantidad(nueva) {
      cantidad = Math.min(Math.max(nueva, 1), CANTIDAD_MAXIMA);
      $pack.find(".compra__cantidad").text(cantidad);
      $pack.find(".compra__total").text(formatoEuros(datos.precio * cantidad));
      $pack.find(".compra__menos").prop("disabled", cantidad === 1);
      $pack.find(".compra__mas").prop("disabled", cantidad === CANTIDAD_MAXIMA);
    }

    $pack.find(".compra__menos").on("click", () => cambiarCantidad(cantidad - 1));
    $pack.find(".compra__mas").on("click", () => cambiarCantidad(cantidad + 1));

    $pack.find(".pack__comprar").on("click", function () {
      const nombre = $pack.find(".personaliza__input").val().trim().toUpperCase();
      const color = $pack.find('input[type="radio"]:checked').val();
      const caja = color === "negro" ? "Caja negra" : "Caja amarilla";
      anadirAlCarrito(
        {
          // id distinto para cada personalización: así no se mezclan en el carrito
          id: `custom-${datos.id}-${color}-${nombre || "sin-nombre"}`,
          nombre: [`${datos.nombre} personalizado`, nombre && `Brewdog para ${nombre}`, caja].filter(Boolean).join(" · "),
          precio: datos.precio,
          imagen: $pack.find(`.packaging__foto--${color}`).attr("src"),
          latas: datos.latas,
          personalizacion: { nombre, color },
        },
        cantidad,
      );
    });

    cambiarCantidad(1);
  });

  // Al cargar la página y también al volver con el botón "atrás"
  $(window).on("pageshow", () => pintarCesta(false));
  pintarCesta(false);
});

/* Igual que en la tienda: el carrito dura mientras se navega por la web;
   al recargar la página, empieza vacío */
if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  sessionStorage.removeItem("carrito");
}
