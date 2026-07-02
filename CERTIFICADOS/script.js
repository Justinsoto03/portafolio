// ==============================
// ABRIR / CERRAR MODAL
// ==============================

const modal = document.getElementById("modal");
const imagenModal = document.getElementById("imagenModal");
const modalCaption = document.getElementById("modalCaption");
const modalDescargar = document.getElementById("modalDescargar");

// Abrir imagen en grande
function abrirImagen(ruta, titulo) {

    imagenModal.src = ruta;
    imagenModal.alt = titulo || "Certificado";
    modalCaption.textContent = titulo || "";
    modalDescargar.href = ruta;
    modalDescargar.setAttribute("download", (titulo || "certificado").replace(/\s+/g, "_") + ".png");

    modal.style.display = "flex";

    // Evita el scroll del fondo
    document.body.style.overflow = "hidden";

}

// Cerrar imagen
function cerrarImagen() {

    modal.style.display = "none";
    imagenModal.src = "";

    // Activa nuevamente el scroll
    document.body.style.overflow = "auto";

}

// Cerrar haciendo clic fuera de la imagen
modal.addEventListener("click", function (e) {

    if (e.target === modal) {
        cerrarImagen();
    }

});

// Cerrar con la tecla ESC
document.addEventListener("keydown", function (e) {

    if (e.key === "Escape") {
        cerrarImagen();
    }

});

// ==============================
// ANIMACIÓN AL HACER SCROLL
// ==============================

const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry, i) => {

        if (entry.isIntersecting) {

            setTimeout(() => {
                entry.target.classList.add("show");
            }, i * 120);

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

cards.forEach((card) => {
    observer.observe(card);
});
