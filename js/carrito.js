/* DATOS DE LA COMPRA */
const maximo = 10;
const precioenvio = { nacional: 4.95, internacional: 12.95 };
const impuesto = 0.21;
const listacupones = { GRIFO10: 0.1 };

/* GUARDAR Y LEER EL CARRITO */
function leercarrito() {
  try {
    const carrito = JSON.parse(sessionStorage.getItem("carrito"));
    return Array.isArray(carrito) ? carrito : [];
  } catch (error) {
    return [];
  }
}

function guardarcarrito(carrito) {
  sessionStorage.setItem("carrito", JSON.stringify(carrito));
}

function vaciarcarrito() {
  sessionStorage.removeItem("carrito");
  sessionStorage.removeItem("cupon");
}

function leerenvio() {
  return localStorage.getItem("envio") === "internacional" ? "internacional" : "nacional";
}

/* CALCULAR TOTALES */
function calculartotales() {
  const redondear = (n) => Math.round(n * 100) / 100;
  const subtotal = redondear(
    leercarrito().reduce((suma, linea) => suma + linea.precio * linea.cantidad, 0),
  );
  const descuento = redondear(subtotal * (listacupones[sessionStorage.getItem("cupon")] || 0));
  return { subtotal, descuento, total: redondear(subtotal - descuento + precioenvio[leerenvio()]) };
}

function formatoeuros(cantidad) {
  return `${cantidad.toLocaleString("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`;
}
