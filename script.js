// script.js

function calcularHelado() {

    const inputCantidad = document.getElementById('cantidad');

    const divResultado = document.getElementById('resultado');

    const cant = parseInt(inputCantidad.value);

    if (cant > 0) {

        const total = (cant * 3850).toLocaleString('es-CO');

        divResultado.innerHTML =
        `🍦 ¡Tu pedido tiene un valor total de $${total} COP!`;

        divResultado.style.display = "block";

        divResultado.style.opacity = "0";

        setTimeout(() => {

            divResultado.style.transition = "0.5s";

            divResultado.style.opacity = "1";

        }, 10);

    } else {

        alert("🍨 Ingresa una cantidad válida.");

        divResultado.style.display = "none";
    }
}