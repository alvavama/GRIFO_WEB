const botonContinuar = document.querySelector(".continuar");

botonContinuar.addEventListener("click", function () {

    const campos = document.querySelectorAll(
        '.formulario input:not([type="checkbox"]), .formulario select'
    );

    let formularioCompleto = true;

    campos.forEach(function(campo) {

        if (campo.value.trim() === "" || 
            campo.value === "Seleccionar país") {

            campo.style.borderColor = "red";
            formularioCompleto = false;

        } else {
            campo.style.borderColor = "#c9c9c4";
        }

    });

    if (formularioCompleto) {

        window.location.href = "ResumenCompra.html";

    } else {

        alert("Por favor, completa todos los campos.");

    }

});
