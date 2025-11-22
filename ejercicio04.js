//EJERCICIO 04
const btnAlternar = document.getElementById("btn-cambiar-texto");
const parrafoAlternar = document.getElementById("texto-dinamico");

btnAlternar.addEventListener("click", () => {
    if (parrafoAlternar.textContent === "Texto original") {
        parrafoAlternar.textContent = "Texto cambiado";
    } else {
        parrafoAlternar.textContent = "Texto original";
    }
});