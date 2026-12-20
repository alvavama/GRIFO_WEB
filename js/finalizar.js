/* =========================================================
   COMPRA CONFIRMADA
   Solo se ve después de comprar: sin pedido, vuelve a la tienda
   ========================================================= */
if (!sessionStorage.getItem("pedido")) {
  window.location.replace("tienda.html");
}
