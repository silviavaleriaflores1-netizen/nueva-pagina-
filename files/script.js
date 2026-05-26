// ============================================
// PARALLAX ADVANCED - SCRIPT PRINCIPAL
// ============================================
class Parallax {
    constructor() {
        this.layers = document.querySelectorAll('.parallax-layer');
        this.scrollY = window.pageYOffset;
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.onScroll());
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
        this.heroSection = document.querySelector('.hero-section');
        if (this.heroSection) {
            this.heroSection.addEventListener('mouseleave', () => this.onMouseLeave());
        }
    }

    onScroll() {
        this.scrollY = window.pageYOffset;
        this.updateParallax();
    }

    onMouseMove(e) {
        if (window.innerWidth < 768) return;
        
        this.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        this.mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        this.updateMouseParallax();
    }

    onMouseLeave() {
        this.layers.forEach(layer => {
            layer.style.transform = '';
        });
    }

    updateParallax() {
        this.layers.forEach(layer => {
            const depth = parseFloat(layer.dataset.depth) || 0.5;
            const yOffset = this.scrollY * depth;
            layer.style.transform = `translateY(${yOffset}px)`;
        });

        // Fade out del contenido
        const heroContent = document.getElementById('heroContent');
        if (heroContent) {
            const heroSection = document.querySelector('.hero-section');
            const heroRect = heroSection.getBoundingClientRect();
            const opacity = Math.max(0, 1 - (Math.abs(heroRect.top) / heroRect.height) * 1.2);
            heroContent.style.opacity = opacity;
        }
    }

    updateMouseParallax() {
        this.layers.forEach(layer => {
            const depth = parseFloat(layer.dataset.depth) || 0.5;
            const x = this.mouseX * 30 * depth;
            const y = this.mouseY * 30 * depth;
            layer.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
}

// Inicializar Parallax cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new Parallax();
});

// ============================================
// MENÚ MÓVIL (HAMBURGUESA)
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navbar = document.getElementById('navbar');

if (menuToggle) {
    menuToggle.addEventListener('click', function() {
        navbar.classList.toggle('active');
    });
}

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function() {
        navbar.classList.remove('active');
    });
});

// ============================================
// AÑO DINÁMICO EN FOOTER
// ============================================
document.getElementById('year').textContent = new Date().getFullYear();

// ============================================
// CARRUSEL DE TESTIMONIOS
// ============================================
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.remove('active');
        dots[i].classList.remove('active');
    });
    
    testimonialCards[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function currentSlide(index) {
    showTestimonial(index);
}

const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
if (nextBtn) nextBtn.addEventListener('click', nextTestimonial);
if (prevBtn) prevBtn.addEventListener('click', prevTestimonial);

// ============================================
// VALIDACIÓN DE FORMULARIO DE CONTACTO
// ============================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();

        // Validar campos no vacíos
        if (!name || !email || !subject || !message) {
            alert('Por favor, completa todos los campos.');
            return;
        }

        // Validar formato de email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, ingresa un correo electrónico válido.');
            return;
        }

        // Mensaje de confirmación
        alert(`¡Gracias, ${name}! Tu mensaje ha sido recibido. Te contactaremos pronto en ${email}`);
        
        // Resetear formulario
        contactForm.reset();
    });
}

// ============================================
// ANIMACIÓN DE SCROLL (FADE-IN)
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observar todos los elementos con clase fade-in
document.querySelectorAll('.fade-in').forEach(element => {
    observer.observe(element);
});

// ============================================
// ANIMACIÓN DE BARRAS DE PROGRESO
// ============================================
const skillsSection = document.getElementById('habilidades');
let skillsAnimated = false;

if (skillsSection) {
    const skillsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                animateSkills();
                skillsAnimated = true;
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillsObserver.observe(skillsSection);
}

function animateSkills() {
    document.querySelectorAll('.skill-progress').forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';
        setTimeout(() => {
            bar.style.width = width;
        }, 100);
    });
}

// ============================================
// SCROLL AL INDICADOR
// ============================================
const scrollDown = document.getElementById('scrollDown');
if (scrollDown) {
    scrollDown.addEventListener('click', function() {
        const trabajosSection = document.getElementById('trabajos');
        if (trabajosSection) {
            trabajosSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}
