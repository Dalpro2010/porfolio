/*
  FASE 1 - JS:
  Objetivo: seleccionar un elemento y responder a un evento click.
*/

// 1) Guardamos en una variable el botón del HTML usando su id.
const btnSaludo = document.getElementById("btnSaludo");

// 2) Escuchamos el evento click para ejecutar código cuando el usuario pulse.
btnSaludo.addEventListener("click", function () {
  // 3) Mostramos un mensaje en una ventana emergente.
  alert("¡Bienvenido a mi portfolio en construcción!");
});
