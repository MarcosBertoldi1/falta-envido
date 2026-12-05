document.addEventListener("DOMContentLoaded", () => {
  // Menú hamburguesa móvil (compatible con id o clase en todas las páginas)
  const menuToggle = document.querySelector("#menu-toggle, #menuToggle, .menu-toggle");
  const navLinks = document.querySelector("#nav-links, #navLinks, .nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      navLinks.classList.toggle("abierto");
      menuToggle.classList.toggle("abierto");
    });

    // Cerrar el menú al tocar cualquier opción
    navLinks.querySelectorAll("a").forEach((enlace) => {
      enlace.addEventListener("click", () => {
        navLinks.classList.remove("abierto");
        menuToggle.classList.remove("abierto");
      });
    });

    // Cerrar al tocar fuera del menú
    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        navLinks.classList.remove("abierto");
        menuToggle.classList.remove("abierto");
      }
      
    });
  }
  
});