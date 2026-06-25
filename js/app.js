// Mensaje de bienvenida
window.onload = function() {
  alert("¡Bienvenido a mi sitio web!");
};

// Mostrar fecha y hora actual
function mostrarFechaHora() {
  let fecha = new Date();
  document.getElementById("fechaHora").innerText = fecha.toLocaleString();
}
setInterval(mostrarFechaHora, 1000);

// Cambio de tema claro/oscuro
function cambiarTema() {
  document.body.classList.toggle("dark-mode");
}
