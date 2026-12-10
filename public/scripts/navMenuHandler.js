// Menú hamburguesa (móvil). La sección activa se marca en el servidor (NavBar.astro).
function initNavMenu() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navbar-default");
  if (!hamburger || !navMenu) return;

  hamburger.onclick = function toggleMenu() {
    const open = navMenu.classList.toggle("hidden") === false;
    hamburger.setAttribute("aria-expanded", String(open));
    hamburger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };
}

// Ejecutar en la carga inicial del DOM
document.addEventListener("DOMContentLoaded", initNavMenu);

// Escuchar el evento de Astro para re-ejecutar el script después de una transición
document.addEventListener("astro:after-swap", initNavMenu);
