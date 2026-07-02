    window.onload = function() {
    window.scrollTo(0, 0); 

    setTimeout(function() {
    window.scrollTo(0, 0);
 }, 1); 
};

function pedirContrasena() {
    const contrasenaCorrecta = "Justin2025"; 
    const contrasenaIngresada = prompt("Por favor, introduce la contraseña para acceder a la Intranet:");

    if (contrasenaIngresada === contrasenaCorrecta) {
        window.open('INTRANET/intranet.html', '_blank'); // Abre en una nueva pestaña
    } else if (contrasenaIngresada !== null) {
        alert("Contraseña incorrecta. Acceso denegado.");
    }
}

// ==============================
// MENÚ MÓVIL (HAMBURGUESA)
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.getElementById("menuToggle");
    const mainNav = document.getElementById("mainNav");
    const navOverlay = document.getElementById("navOverlay");

    if (!menuToggle || !mainNav || !navOverlay) return;

    function abrirMenu() {
        mainNav.classList.add("is-open");
        navOverlay.classList.add("is-active");
        menuToggle.classList.add("is-active");
        menuToggle.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    }

    function cerrarMenu() {
        mainNav.classList.remove("is-open");
        navOverlay.classList.remove("is-active");
        menuToggle.classList.remove("is-active");
        menuToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    menuToggle.addEventListener("click", () => {
        if (mainNav.classList.contains("is-open")) {
            cerrarMenu();
        } else {
            abrirMenu();
        }
    });

    navOverlay.addEventListener("click", cerrarMenu);

    // Cerrar al hacer clic en un enlace del menú
    mainNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", cerrarMenu);
    });

    // Cerrar con la tecla ESC
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") cerrarMenu();
    });

    // Cerrar automáticamente si la pantalla vuelve a tamaño de escritorio
    window.addEventListener("resize", () => {
        if (window.innerWidth > 992) cerrarMenu();
    });

});