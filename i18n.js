// ==============================
// TRADUCCIONES ES / EN — SITIO COMPLETO
// Se usa en index.html y en CERTIFICADOS/index.html
// El idioma elegido se guarda en localStorage y se
// mantiene al navegar entre páginas del sitio.
// ==============================

const translations = {
    es: {
        // --- Navbar (index) ---
        navInicio: "Inicio",
        navAbout: "Acerca de Mi",
        navProjects: "Proyectos",
        navServices: "Servicios",
        navCert: "Certificados",
        navIntranet: "INTRANET",

        // --- Hero (index) ---
        greeting: "Hola soy,",
        hireBtn: "Contratar",
        downloadCV: "Descargar CV",
        followMe: "Sígueme en:",
        availability: "Disponible para nuevos proyectos",
        miniStatProjects: "Proyectos",
        miniStatTech: "Tecnologías",
        miniStatCommitment: "Compromiso",

        // --- Acerca de mí (index) ---
        aboutTitle: "Acerca de Mí",
        aboutDesc: 'Estudiante de "Desarrollo de Sistemas". Me apasiona crear, aprender y llevar mis ideas a la realidad a través de la programación y creatividad.',
        eduTitle: "| Educación",
        eduInst: 'Instituto Superior de Maria Elena Moyano "ISMEM"',
        eduCareer: "Carrera de Desarrollo de Sistemas",
        eduStatus: "Actualmente estudiando",
        expTitle: "| Experiencia",
        expRole: "Desarrollador Junior / Prácticas",
        expDesc: "Desarrollo y mantenimiento de módulos para sistemas internos",
        expStatus: "2025 - Actualmente",
        skillsTitle: "| Habilidades Técnicas",
        skillDB: "Bases de Datos",

        // --- Proyectos (index) ---
        projectsTitle: "Mis Proyectos",
        projectsSubtitle: "Algunos de los proyectos en los que he trabajado",
        project1Title: "Página de Florería",
        project1Desc: "Página web para una florería local con catálogo de productos y sistema de pedidos en línea.",
        project2Title: "Plataforma de Municipalidad",
        project2Desc: "Desarrollo de un sistema web educativo con gestión de usuarios y cursos interactivos.",
        project3Title: "App Móvil de Pedidos",
        project3Desc: "Aplicación móvil para realizar pedidos en restaurantes locales con seguimiento en tiempo real.",
        viewProject: "Ver Proyecto →",

        // --- Servicios (index) ---
        servicesTitle: "Mis Servicios",
        servicesSubtitle: "Lo que puedo hacer por ti",
        service1Title: "Desarrollo Web",
        service1Desc: "Creación de aplicaciones web modernas y responsivas con las últimas tecnologías (React, Node.js, etc.).",
        service2Title: "Desarrollo de Sistemas",
        service2Desc: "Diseño e implementación de sistemas de software robustos y escalables para la gestión de datos.",
        service3Title: "Full Stack",
        service3Desc: "Soluciones completas desde el backend (servidores y bases de datos) hasta el frontend (interfaz de usuario).",
        hireMeLink: "Contratarme →",

        // --- Footer (index) ---
        footerAboutDesc: "Desarrollador de Sistemas y estudiante. Creando soluciones innovadoras con código.",
        footerLinksTitle: "ENLACES RÁPIDOS",
        footerFollowTitle: "SÍGUEME",
        footerCopyright: "© 2025 Justin. Todos los derechos reservados.",

        // --- Certificados (CERTIFICADOS/index.html) ---
        volver: "Volver al Portafolio",
        tag: "Certificaciones",
        eyebrow: "Portafolio Profesional",
        heroTitle: 'Mis <span>Certificaciones</span>',
        heroText: "Cada certificado representa un paso más en mi formación como desarrollador de software. Aquí encontrarás las certificaciones obtenidas durante mi preparación académica y profesional.",
        statCerts: "Certificados",
        statInst: "Instituciones",
        statDone: "Completados",
        badge1: "Iniciación Digital",
        title1: "Iniciación en Competencias Digitales",
        desc1: "Bloque I del programa. Incluye Python, bases de datos SQL, ciberseguridad, fundamentos de desarrollo web y cloud computing.",
        desc2: "Curso impartido por Lisa Crispin sobre automatización de pruebas aplicada a flujos de integración y entrega continua.",
        title3: "Diplomatura en Ingeniería DevOps",
        desc3: "Kubernetes, Docker y Google Cloud. Diplomatura completada con un puntaje del 100%, certificada por CPD.",
        verCert: "Ver Certificado",
        descargar: "Descargar",
        footer: "© 2026 Justin Soto | Todos los derechos reservados."
    },
    en: {
        // --- Navbar (index) ---
        navInicio: "Home",
        navAbout: "About Me",
        navProjects: "Projects",
        navServices: "Services",
        navCert: "Certificates",
        navIntranet: "INTRANET",

        // --- Hero (index) ---
        greeting: "Hi, I'm",
        hireBtn: "Hire Me",
        downloadCV: "Download CV",
        followMe: "Follow me on:",
        availability: "Available for new projects",
        miniStatProjects: "Projects",
        miniStatTech: "Technologies",
        miniStatCommitment: "Commitment",

        // --- About (index) ---
        aboutTitle: "About Me",
        aboutDesc: 'A "Systems Development" student. I\'m passionate about creating, learning, and turning my ideas into reality through programming and creativity.',
        eduTitle: "| Education",
        eduInst: 'Instituto Superior de Maria Elena Moyano "ISMEM"',
        eduCareer: "Systems Development Program",
        eduStatus: "Currently studying",
        expTitle: "| Experience",
        expRole: "Junior Developer / Intern",
        expDesc: "Development and maintenance of modules for internal systems",
        expStatus: "2025 - Present",
        skillsTitle: "| Technical Skills",
        skillDB: "Databases",

        // --- Projects (index) ---
        projectsTitle: "My Projects",
        projectsSubtitle: "Some of the projects I've worked on",
        project1Title: "Flower Shop Website",
        project1Desc: "Website for a local flower shop with a product catalog and online ordering system.",
        project2Title: "Municipality Platform",
        project2Desc: "Development of an educational web system with user management and interactive courses.",
        project3Title: "Mobile Ordering App",
        project3Desc: "Mobile app for placing orders at local restaurants with real-time tracking.",
        viewProject: "View Project →",

        // --- Services (index) ---
        servicesTitle: "My Services",
        servicesSubtitle: "What I can do for you",
        service1Title: "Web Development",
        service1Desc: "Building modern, responsive web applications with the latest technologies (React, Node.js, etc.).",
        service2Title: "Systems Development",
        service2Desc: "Design and implementation of robust, scalable software systems for data management.",
        service3Title: "Full Stack",
        service3Desc: "Complete solutions from the backend (servers and databases) to the frontend (user interface).",
        hireMeLink: "Hire Me →",

        // --- Footer (index) ---
        footerAboutDesc: "Systems Developer and student. Building innovative solutions with code.",
        footerLinksTitle: "QUICK LINKS",
        footerFollowTitle: "FOLLOW ME",
        footerCopyright: "© 2025 Justin. All rights reserved.",

        // --- Certificates (CERTIFICADOS/index.html) ---
        volver: "Back to Portfolio",
        tag: "Certifications",
        eyebrow: "Professional Portfolio",
        heroTitle: 'My <span>Certifications</span>',
        heroText: "Each certificate represents another step forward in my training as a software developer. Here you'll find the certifications earned throughout my academic and professional journey.",
        statCerts: "Certificates",
        statInst: "Institutions",
        statDone: "Completed",
        badge1: "Digital Foundations",
        title1: "Introduction to Digital Skills",
        desc1: "Block I of the program. Covers Python, SQL databases, cybersecurity, web development fundamentals and cloud computing.",
        desc2: "Course taught by Lisa Crispin on test automation applied to CI/CD pipelines.",
        title3: "Diploma in DevOps Engineering",
        desc3: "Kubernetes, Docker and Google Cloud. Diploma completed with a 100% score, certified by CPD.",
        verCert: "View Certificate",
        descargar: "Download",
        footer: "© 2026 Justin Soto | All rights reserved."
    }
};

// ==============================
// APLICAR IDIOMA
// ==============================

function aplicarIdioma(lang) {

    document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key] !== undefined) {
            el.textContent = translations[lang][key];
        }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        const key = el.getAttribute("data-i18n-html");
        if (translations[lang][key] !== undefined) {
            el.innerHTML = translations[lang][key];
        }
    });

    document.documentElement.lang = lang;

    document.querySelectorAll(".lang-opt").forEach((el) => {
        el.classList.toggle("is-active", el.getAttribute("data-lang-label") === lang);
    });

    localStorage.setItem("idioma", lang);
}

// ==============================
// INICIALIZAR
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const guardado = localStorage.getItem("idioma");
    const preferido = guardado || (navigator.language && navigator.language.startsWith("en") ? "en" : "es");

    aplicarIdioma(preferido);

    const btn = document.getElementById("langToggle");

    if (btn) {
        btn.addEventListener("click", () => {
            const actual = localStorage.getItem("idioma") || "es";
            const nuevo = actual === "es" ? "en" : "es";
            aplicarIdioma(nuevo);
        });
    }

});

// Sincroniza el idioma si el usuario lo cambia en otra pestaña abierta del sitio
window.addEventListener("storage", (e) => {
    if (e.key === "idioma" && e.newValue) {
        aplicarIdioma(e.newValue);
    }
});
