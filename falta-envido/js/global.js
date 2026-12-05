document.addEventListener("DOMContentLoaded", () => {
  // Menú hamburguesa móvil
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("abierto");
    });
  }
});