// EmailJS sera initialisé lors de l'envoi du formulaire avec la clé publique configurée

// Menu mobile avec animation
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
        
        // Animation des barres du hamburger
        const spans = hamburger.querySelectorAll('span');
        if (hamburger.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // Fermer le menu quand on clique sur un lien avec animation
    document.querySelectorAll('.nav-menu a').forEach((link, index) => {
        link.addEventListener('click', () => {
            // Animation de fermeture avec délai
            navMenu.style.transition = 'left 0.3s ease';
            setTimeout(() => {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
                const spans = hamburger.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }, 100);
        });
        
        // Animation d'apparition des liens au hover
        link.addEventListener('mouseenter', () => {
            link.style.transform = 'translateX(5px)';
        });
        link.addEventListener('mouseleave', () => {
            link.style.transform = 'translateX(0)';
        });
    });
}

// Smooth scroll pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70; // Compenser la hauteur de la navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar scroll effect avec parallaxe
let lastScroll = 0;
const navbar = document.querySelector('.navbar');
const navBrand = document.querySelector('.nav-brand h1');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Effet d'ombre dynamique
    if (currentScroll > 100) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        navbar.style.backdropFilter = 'blur(10px)';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.backdropFilter = 'none';
        navbar.style.backgroundColor = 'var(--white)';
    }
    
    // Animation du logo au scroll
    if (navBrand) {
        if (currentScroll > 50) {
            navBrand.style.transform = 'scale(0.95)';
            navBrand.style.transition = 'transform 0.3s ease';
        } else {
            navBrand.style.transform = 'scale(1)';
        }
    }
    
    lastScroll = currentScroll;
});

// Formulaire de contact avec EmailJS
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Désactiver le bouton pendant l'envoi avec animation
        const submitButton = contactForm.querySelector('.submit-button');
        const originalButtonText = submitButton.textContent;
        submitButton.disabled = true;
        submitButton.classList.add('loading');
        submitButton.textContent = 'Envoi en cours...';
        
        // Masquer les messages précédents
        formMessage.style.display = 'none';
        formMessage.className = 'form-message';
        
        // Récupérer les valeurs du formulaire
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            message: document.getElementById('message').value
        };
        
        // Paramètres EmailJS
        // REMPLACER CES VALEURS PAR VOS VRAIES VALEURS EmailJS
        const serviceID = 'YOUR_SERVICE_ID';
        const templateID = 'YOUR_TEMPLATE_ID';
        const publicKey = 'YOUR_PUBLIC_KEY';
        
        try {
            // Initialiser EmailJS avec la clé publique
            emailjs.init(publicKey);
            
            // Envoyer l'email
            await emailjs.send(serviceID, templateID, {
                from_name: formData.name,
                from_email: formData.email,
                phone: formData.phone,
                message: formData.message,
                to_email: 'contact@fermebeun.com' // Email de destination
            });
            
            // Succès
            formMessage.textContent = 'Merci ! Votre message a été envoyé avec succès.';
            formMessage.className = 'form-message success';
            formMessage.style.display = 'block';
            
            // Réinitialiser le formulaire
            contactForm.reset();
            
            // Scroll vers le message de succès
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } catch (error) {
            console.error('Erreur EmailJS:', error);
            
            // Erreur
            formMessage.textContent = 'Une erreur est survenue. Veuillez réessayer ou nous contacter directement par téléphone.';
            formMessage.className = 'form-message error';
            formMessage.style.display = 'block';
            
            // Scroll vers le message d'erreur
            formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } finally {
            // Réactiver le bouton avec animation
            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;
            
            // Animation de réinitialisation
            setTimeout(() => {
                submitButton.style.transform = 'scale(1)';
            }, 300);
        }
    });
}

// Animation au scroll avancée avec stagger effect
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Délai progressif pour effet stagger
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                entry.target.classList.add('animated');
            }, index * 100);
            
            // Ne plus observer cet élément
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observer les cartes et sections avec animations
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.activite-card, .engagement-card, .produit-card, .blog-card, .info-item');
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px) scale(0.9)';
        el.style.transition = 'opacity 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55), transform 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
        observer.observe(el);
    });
    
    // Animation du titre de section
    const sectionTitles = document.querySelectorAll('.section-title');
    sectionTitles.forEach(title => {
        title.style.opacity = '0';
        title.style.transform = 'translateY(-20px)';
        title.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        const titleObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        }, { threshold: 0.5 });
        
        titleObserver.observe(title);
    });
});

// Gestion de la vidéo hero avec parallaxe subtil
const heroVideo = document.querySelector('.hero-video');
if (heroVideo) {
    heroVideo.addEventListener('error', () => {
        console.warn('La vidéo hero.mp4 n\'a pas pu être chargée. Utilisation d\'un fond alternatif.');
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.backgroundImage = 'linear-gradient(135deg, #2d5016 0%, #4CAF50 100%)';
        }
    });
    
    // Effet parallaxe subtil sur la vidéo
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            heroVideo.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroVideo.style.transition = 'transform 0.1s ease-out';
        }
    });
}

// Micro-interactions sur les inputs du formulaire
document.addEventListener('DOMContentLoaded', () => {
    const inputs = document.querySelectorAll('.form-group input, .form-group textarea');
    
    inputs.forEach(input => {
        // Animation au focus
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
            this.parentElement.style.transition = 'transform 0.3s ease';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
        
        // Validation en temps réel
        input.addEventListener('input', function() {
            if (this.validity.valid && this.value.length > 0) {
                this.style.borderColor = 'var(--light-green)';
            } else if (this.value.length === 0) {
                this.style.borderColor = 'var(--lighter-green)';
            }
        });
    });
});

// Animation des cartes au hover avec effet de profondeur
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.activite-card, .engagement-card, .produit-card, .blog-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
});

// Animation du CTA button avec effet de vague
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
}

// Ajout du style ripple dynamiquement
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }
    .cta-button .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Carousel automatique pour les produits
document.addEventListener('DOMContentLoaded', () => {
    const carousel = document.getElementById('produits-carousel');
    if (carousel) {
        const cards = carousel.querySelectorAll('.produit-card');
        
        // Dupliquer les cartes pour un défilement infini
        if (cards.length > 0) {
            // Cloner toutes les cartes pour créer une boucle infinie
            cards.forEach(card => {
                const clone = card.cloneNode(true);
                carousel.appendChild(clone);
            });
        }
        
        // Pause au hover pour meilleure UX
        const wrapper = carousel.closest('.produits-carousel-wrapper');
        if (wrapper) {
            wrapper.addEventListener('mouseenter', () => {
                carousel.style.animationPlayState = 'paused';
            });
            
            wrapper.addEventListener('mouseleave', () => {
                carousel.style.animationPlayState = 'running';
            });
        }
    }
});

