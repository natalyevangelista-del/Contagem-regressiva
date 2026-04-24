function iniciar() {
    let numero = Number(document.getElementById("numero").value);
    let contador = document.getElementById("contador");

    let intervalo = setInterval(function () {
        contador.innerHTML = numero;

        if (numero === 0) {
            clearInterval(intervalo);
        }

        numero--;
    }, 1000);
}