$(function () {
  /* BRIEF: LIBRERÍA AOS (ANIMACIONES AL BAJAR) */
  AOS.init({ duration: 800, easing: "ease-out-cubic", once: false, offset: 80 });

  /* BOTÓN VOLVER */
  const $volver = $("#volver");
  let anterior = null;
  try {
    const url = new URL(document.referrer);
    if (url.origin === location.origin && url.pathname !== location.pathname) anterior = url.href;
  } catch (error) {
  }
  if (anterior) $volver.attr("href", anterior);

  $volver.on("click", function (evento) {
    const hayhistorial = location.protocol === "file:" && history.length > 1;
    if ((anterior && !location.hash) || (hayhistorial && !location.hash)) {
      evento.preventDefault();
      history.back();
    }
  });

  /* BRIEF: PERSONALIZACIÓN DE LA CAJA CON JQUERY */
  $(".packcustom").each(function () {
    const $pack = $(this);
    const $packaging = $pack.find(".caja");
    const $nombre = $pack.find(".nombrecaja");
    const $texto = $pack.find(".textocaja");
    const $input = $pack.find(".inputpersonaliza");

    function ajustar() {
      $nombre.css({ "--escala": 1, "max-width": "none" });
      const natural = $nombre[0].offsetWidth;
      $nombre.css("max-width", "");
      const hueco = $nombre[0].offsetWidth;
      if (natural > hueco) $nombre.css("--escala", (hueco / natural).toFixed(3));
    }

    function escribir() {
      const valor = $input.val().trim();
      const estabavacio = $nombre.hasClass("nombrevacio");
      $texto.text(valor || "TU NOMBRE");
      $nombre.toggleClass("nombrevacio", !valor);
      if (valor && estabavacio) {
        $texto.removeClass("textoanimado");
        void $texto[0].offsetWidth;
        $texto.addClass("textoanimado");
      }
      ajustar();
    }

    $input.on("input", escribir);
    $pack.find('input[type="radio"]').on("change", function () {
      $packaging.attr("data-color", this.value);
    });

    $packaging.attr("data-color", $pack.find('input[type="radio"]:checked').val());
    $nombre.addClass("nombrevacio");
    escribir();
    $(window).on("resize", ajustar);
    if (document.fonts) document.fonts.ready.then(ajustar);
  });

  /* CANTIDAD Y CARRITO */
  let esperaaviso = null;
  function avisar(texto) {
    clearTimeout(esperaaviso);
    $("#aviso").text(texto).addClass("avisovisible");
    esperaaviso = setTimeout(() => $("#aviso").removeClass("avisovisible"), 3000);
  }

  function pintarcesta(consalto) {
    const total = leercarrito().reduce((suma, linea) => suma + linea.cantidad, 0);
    $("#cestacantidad").text(total);
    const $cesta = $("#cesta").toggleClass("cestavisible", total > 0).removeClass("cestasalto");
    if (consalto) {
      void $cesta[0].offsetWidth;
      $cesta.addClass("cestasalto");
    }
  }

  function anadiralcarrito(producto, cantidad) {
    const carrito = leercarrito();
    const linea = carrito.find((item) => item.id === producto.id);
    const hueco = maximo - (linea ? linea.cantidad : 0);
    if (hueco <= 0) {
      avisar(`Ya tienes el máximo de ${maximo} × ${producto.nombre}`);
      return;
    }
    const anadidos = Math.min(cantidad, hueco);
    if (linea) linea.cantidad += anadidos;
    else carrito.push({ ...producto, cantidad: anadidos });
    try {
      guardarcarrito(carrito);
      pintarcesta(true);
      const tope = anadidos < cantidad ? ` (máximo ${maximo})` : "";
      avisar(`Añadido al carrito: ${anadidos} × ${producto.nombre}${tope}`);
    } catch (error) {
      avisar("No se ha podido guardar en el carrito");
    }
  }

  $(".packcustom").each(function () {
    const $pack = $(this);
    const datos = $pack.data();
    let cantidad = 1;

    function cambiarcantidad(nueva) {
      cantidad = Math.min(Math.max(nueva, 1), maximo);
      $pack.find(".numerocantidad").text(cantidad);
      $pack.find(".cajatotal").text(formatoeuros(datos.precio * cantidad));
      $pack.find(".restar").prop("disabled", cantidad === 1);
      $pack.find(".sumar").prop("disabled", cantidad === maximo);
    }

    $pack.find(".restar").on("click", () => cambiarcantidad(cantidad - 1));
    $pack.find(".sumar").on("click", () => cambiarcantidad(cantidad + 1));

    $pack.find(".comprarcustom").on("click", function () {
      const nombre = $pack.find(".inputpersonaliza").val().trim().toUpperCase();
      const color = $pack.find('input[type="radio"]:checked').val();
      const caja = color === "negro" ? "Caja negra" : "Caja amarilla";
      anadiralcarrito(
        {
          id: `custom-${datos.id}-${color}-${nombre || "sin-nombre"}`,
          nombre: [`${datos.nombre} personalizado`, nombre && `Brewdog para ${nombre}`, caja].filter(Boolean).join(" · "),
          precio: datos.precio,
          imagen: $pack.find(`.caja${color}`).attr("src"),
          latas: datos.latas,
          personalizacion: { nombre, color },
        },
        cantidad,
      );
    });

    cambiarcantidad(1);
  });

  $(window).on("pageshow", () => pintarcesta(false));
  pintarcesta(false);
});

if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
  sessionStorage.removeItem("carrito");
}
