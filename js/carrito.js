/* =========================================================
   CARRITO: lo que comparten la tienda, el resumen y el pago
   Se guarda en sessionStorage, clave "carrito":
   [{ id, nombre, precio, cantidad, imagen, latas }]
   ========================================================= */
const CANTIDAD_MAXIMA = 10; // unidades de cada pack que se pueden comprar
const ENVIO = { nacional: 4.95, internacional: 12.95 }; // en euros
const IVA = 0.21; // los precios ya lo llevan incluido
const CUPONES = { GRIFO10: 0.1 }; // código: parte del subtotal que descuenta

function leerCarrito() {
  try {
    const carrito = JSON.parse(sessionStorage.getItem("carrito"));
    return Array.isArray(carrito) ? carrito : [];
  } catch (error) {
    return [];
  }
}

function guardarCarrito(carrito) {
  sessionStorage.setItem("carrito", JSON.stringify(carrito));
}

// Al terminar la compra
function vaciarCarrito() {
  sessionStorage.removeItem("carrito");
  sessionStorage.removeItem("cupon");
}

// Lo cambian el resumen y el país elegido en los datos personales
function leerEnvio() {
  return localStorage.getItem("grifo_envio") === "internacional" ? "internacional" : "nacional";
}

function calcularTotales() {
  const redondear = (n) => Math.round(n * 100) / 100;
  const subtotal = redondear(
    leerCarrito().reduce((suma, linea) => suma + linea.precio * linea.cantidad, 0),
  );
  const descuento = redondear(subtotal * (CUPONES[sessionStorage.getItem("cupon")] || 0));
  return { subtotal, descuento, total: redondear(subtotal - descuento + ENVIO[leerEnvio()]) };
}

// 12.9 -> "12,90 €"
function formatoEuros(cantidad) {
  return `${cantidad.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
}
