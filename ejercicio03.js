//EJERCICIO 03
const btnCambiarTexto = document.getElementById('btn-cambiar-texto');
const textoDinamico = document.getElementById('texto-dinamico');

btnCambiarTexto.addEventListener('click', () => {
  textoDinamico.textContent = 'Texto cambiado';
});