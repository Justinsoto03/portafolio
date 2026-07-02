document.addEventListener("DOMContentLoaded", () => {

    /* =============================
           CARRUSELES INFINITOS (Duplicación de imágenes para loop)
    ============================= */

    document.querySelectorAll(".track").forEach(track => {
        const imgs = [...track.children];
        // Duplica cada imagen y la añade al final del track
        imgs.forEach(img => {
            track.appendChild(img.cloneNode(true));
        });
    });


    /* =============================
           VOLVER ARRIBA AL RECARGAR (Asegura que el video se vea bien al inicio)
    ============================= */
    window.onbeforeunload = () => {
        window.scrollTo(0, 0);
    };

    /* =============================
       CLICK PARA AGRANDAR
============================= */

const viewer = document.getElementById("imageViewer");
const viewerImg = document.getElementById("viewerImg");

document.querySelectorAll(".track img").forEach(img => {
    img.addEventListener("click", () => {
        viewerImg.src = img.src;
        viewer.classList.add("show");
    });
});

// Cerrar al hacer click fuera
viewer.addEventListener("click", () => {
    viewer.classList.remove("show");
});

});