// Seleccionar elementos del DOM
const navbarToggle = document.getElementById('navbarToggle');
const navbarMenu = document.getElementById('navbarMenu');
const navbarActions = document.querySelector('.navbar-actions');
const navLinks = document.querySelectorAll('.nav-link');
const navbar = document.getElementById('navbar');

/**
 * Toggle del menú móvil - CORREGIDO
 */
navbarToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // Prevenir que el click se propague
    
    // Toggle de la clase "active" en el botón hamburguesa
    navbarToggle.classList.toggle('active');
    
    // Toggle de la clase "active" en el menú y acciones
    navbarMenu.classList.toggle('active');
    navbarActions.classList.toggle('active');
    
    // Prevenir scroll del body cuando el menú está abierto
    if (navbarMenu.classList.contains('active')) {
        document.body.classList.add('menu-open');
        document.body.style.overflow = 'hidden';
    } else {
        document.body.classList.remove('menu-open');
        document.body.style.overflow = '';
    }
});

/**
 * Cerrar el menú al hacer clic en un enlace (en móviles)
 */
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Solo cerrar el menú en móviles (cuando el toggle es visible)
        if (navbarToggle.style.display !== 'none' && window.innerWidth <= 768) {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
            navbarActions.classList.remove('active');
            document.body.classList.remove('menu-open');
            document.body.style.overflow = '';
        }
        
        // Quitar clase active de todos los enlaces
        navLinks.forEach(l => l.classList.remove('active'));
        
        // Añadir clase active al enlace clicado
        link.classList.add('active');
    });
});

/**
 * Cambiar el estilo de la navbar al hacer scroll - ACTUALIZADO para diseño neon
 */
window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Cambiar el estilo de la navbar al hacer scroll
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
        navbar.style.background = 'rgba(5, 5, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 5px 30px rgba(255, 0, 255, 0.2)';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.background = 'rgba(10, 10, 20, 0.9)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = 'var(--shadow-neon-pink)';
    }
});

/**
 * Scroll spy - Resaltar el enlace de la sección actual
 */
const sections = document.querySelectorAll('.section');

const observerOptions = {
    root: null,
    rootMargin: '-50% 0px -50% 0px',
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            
            // Quitar active de todos los enlaces
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Añadir active al enlace correspondiente
            const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}, observerOptions);

// Observar todas las secciones
sections.forEach(section => {
    observer.observe(section);
});

/**
 * Cerrar el menú al hacer clic fuera de él (en móviles) - CORREGIDO
 */
document.addEventListener('click', (e) => {
    const isClickInsideMenu = navbarMenu.contains(e.target);
    const isClickInsideToggle = navbarToggle.contains(e.target);
    const isClickInsideActions = navbarActions.contains(e.target);
    const isMenuOpen = navbarMenu.classList.contains('active');
    
    // Solo en móviles
    if (window.innerWidth <= 768 && isMenuOpen) {
        // Si el click NO está en el menú, toggle o acciones, cerrar el menú
        if (!isClickInsideMenu && !isClickInsideToggle && !isClickInsideActions) {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
            navbarActions.classList.remove('active');
            document.body.classList.remove('menu-open');
            document.body.style.overflow = '';
        }
    }
});

/**
 * Animación de aparición suave para las cards al hacer scroll - ACTUALIZADO
 */
const observeElements = document.querySelectorAll('.service-card, .portfolio-item, .testimonial');

const fadeInObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
            }, index * 150);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

observeElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s cubic-bezier(0.34, 1.56, 0.64, 1), transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
    fadeInObserver.observe(element);
});

/**
 * Manejar cambios de tamaño de ventana - NUEVO
 */
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        // Si cambiamos a desktop (ancho > 768), asegurarse de que el menú esté visible
        if (window.innerWidth > 768) {
            navbarMenu.classList.remove('active');
            navbarActions.classList.remove('active');
            navbarToggle.classList.remove('active');
            document.body.classList.remove('menu-open');
            document.body.style.overflow = '';
            
            // Mostrar menú y acciones (ya están visibles por CSS, pero por si acaso)
            navbarMenu.style.display = 'flex';
            navbarActions.style.display = 'flex';
        } else {
            // En móvil, ocultar menú por defecto (ya está en CSS)
            navbarMenu.classList.remove('active');
            navbarActions.classList.remove('active');
            navbarToggle.classList.remove('active');
        }
    }, 250);
});

/**
 * Inicialización al cargar la página - NUEVO
 */
document.addEventListener('DOMContentLoaded', () => {
    // Asegurar que en desktop el menú esté visible
    if (window.innerWidth > 768) {
        navbarMenu.style.display = 'flex';
        navbarActions.style.display = 'flex';
    }
    
    // Actualizar navbar según scroll inicial
    if (window.pageYOffset > 50) {
        navbar.classList.add('scrolled');
        navbar.style.background = 'rgba(5, 5, 10, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 5px 30px rgba(255, 0, 255, 0.2)';
    }
    
    // Verificar si hay hash en la URL y actualizar enlace activo
    const hash = window.location.hash;
    if (hash) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-link[href="${hash}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }
});

/**
 * Mejorar la experiencia táctil para móviles - NUEVO
 */
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    // Solo en móviles con menú abierto
    if (window.innerWidth <= 768 && navbarMenu.classList.contains('active')) {
        const swipeDistance = touchEndX - touchStartX;
        
        // Si el deslizamiento es significativo hacia la izquierda, cerrar menú
        if (swipeDistance < -100) {
            navbarToggle.classList.remove('active');
            navbarMenu.classList.remove('active');
            navbarActions.classList.remove('active');
            document.body.classList.remove('menu-open');
            document.body.style.overflow = '';
        }
    }
}

/**
 * Prevenir comportamiento por defecto del body cuando el menú está abierto - NUEVO
 */
document.addEventListener('touchmove', (e) => {
    if (document.body.classList.contains('menu-open') && window.innerWidth <= 768) {
        e.preventDefault();
    }
}, { passive: false });