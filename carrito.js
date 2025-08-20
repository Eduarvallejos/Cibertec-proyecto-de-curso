const miniaturas = document.querySelectorAll('.miniatura');
const imagenPrincipal = document.getElementById('imagenPrincipal');

miniaturas.forEach((miniatura) => {
  miniatura.addEventListener('click', () => {
    // Cambiar la imagen principal al hacer clic en una miniatura
    imagenPrincipal.src = miniatura.src;
  });
});

const btnMas = document.querySelector('.mas');
const btnMenos = document.querySelector('.menos');
const cantidadInput = document.getElementById('cantidadInput');
const precioUnitario = parseFloat(document.getElementById('precioUnitario').innerText);
const precioTotal = document.getElementById('precioTotal');

function actualizarPrecioTotal() {
    let cantidad = parseInt(cantidadInput.value);
    if (isNaN(cantidad) || cantidad < 1) {
        cantidad = 1; // Asegurarse de que la cantidad sea al menos 1
        inputCantidad.value = 1;
    }
    const total = (precioUnitario * cantidad).toFixed(2);
    precioTotal.innerText = total;
}
btnMas.addEventListener('click', () => {
    cantidadInput.value = parseInt(cantidadInput.value) + 1;
    actualizarPrecioTotal();
});

btnMenos.addEventListener('click', () => {
    if (parseInt(cantidadInput.value) > 1) {
        cantidadInput.value = parseInt(cantidadInput.value) - 1;
        actualizarPrecioTotal();
    }
});
