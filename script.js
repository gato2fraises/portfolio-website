/* ====================================================================
   AGENCEWEB PRO - JavaScript Premium 2025
   Interactions modernes, animations fluides, UX exceptionnelle
   ==================================================================== */

/**
 * SITE VITRINE MODERNE 2025
 * JavaScript professionnel avec ES2025+
 * Animations fluides et interactions avancées
 */

// === CONFIGURATION GLOBALE ===
const CONFIG = {
    animationDuration: 300,
    scrollOffset: 80,
    throttleDelay: 100,
    observerThreshold: 0.1,
    animationClasses: {
        fadeIn: 'animate-fade-in',
        slideUp: 'animate-slide-up',
        visible: 'visible'
    }
};

// === GESTIONNAIRE DE NAVIGATION ===
class NavigationManager {
    constructor() {
        this.nav = document.querySelector('.nav');
        this.navToggle = document.querySelector('.nav__toggle');
        this.navMenu = document.querySelector('.nav__menu');
        this.navLinks = document.querySelectorAll('.nav__link');
        this.header = document.querySelector('.header');
        this.backToTop = document.querySelector('.back-to-top');
        
        this.isMenuOpen = false;
        this.lastScrollY = 0;
        this.scrollThreshold = 100;
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setActiveLink();
        this.createBackToTop();
    }
    
    bindEvents() {
        // Toggle mobile menu
        this.navToggle?.addEventListener('click', () => this.toggleMobileMenu());
        
        // Close menu on link click
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const target = link.getAttribute('href');
                this.closeMobileMenu();
                this.smoothScroll(target);
            });
        });
        
        // Scroll events
        window.addEventListener('scroll', this.throttle(() => {
            this.handleScroll();
            this.updateActiveLink();
            this.toggleBackToTop();
        }, CONFIG.throttleDelay));
        
        // Resize events
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && this.isMenuOpen) {
                this.closeMobileMenu();
            }
        });
        
        // Back to top
        this.backToTop?.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
    
    toggleMobileMenu() {
        this.isMenuOpen = !this.isMenuOpen;
        this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        document.body.style.overflow = this.isMenuOpen ? 'hidden' : '';
    }
    
    closeMobileMenu() {
        if (this.isMenuOpen) {
            this.isMenuOpen = false;
            this.navToggle.classList.remove('active');
            this.navMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    handleScroll() {
        const currentScrollY = window.scrollY;
        
        // Header background on scroll
        if (currentScrollY > 50) {
            this.header.style.background = 'rgba(255, 255, 255, 0.98)';
            this.header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            this.header.style.background = 'rgba(255, 255, 255, 0.95)';
            this.header.style.boxShadow = 'none';
        }
        
        this.lastScrollY = currentScrollY;
    }
    
    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + CONFIG.scrollOffset + 50;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const link = document.querySelector(`.nav__link[href="#${sectionId}"]`);
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                this.navLinks.forEach(l => l.classList.remove('active'));
                link?.classList.add('active');
            }
        });
    }
    
    setActiveLink() {
        const currentHash = window.location.hash || '#accueil';
        this.navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === currentHash);
        });
    }
    
    smoothScroll(target) {
        const element = document.querySelector(target);
        if (element) {
            const offsetTop = element.offsetTop - CONFIG.scrollOffset;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }
    
    toggleBackToTop() {
        const scrolled = window.scrollY > 500;
        this.backToTop?.classList.toggle('visible', scrolled);
    }
    
    createBackToTop() {
        if (!this.backToTop) {
            const btn = document.createElement('button');
            btn.className = 'back-to-top';
            btn.innerHTML = '↑';
            btn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            document.body.appendChild(btn);
            this.backToTop = btn;
        }
    }
    
    throttle(func, delay) {
        let timeoutId;
        let lastExecTime = 0;
        return function (...args) {
            const currentTime = Date.now();
            
            if (currentTime - lastExecTime > delay) {
                func.apply(this, args);
                lastExecTime = currentTime;
            } else {
                clearTimeout(timeoutId);
                timeoutId = setTimeout(() => {
                    func.apply(this, args);
                    lastExecTime = Date.now();
                }, delay - (currentTime - lastExecTime));
            }
        };
    }
}

// === GESTIONNAIRE DE PORTFOLIO ===
class PortfolioManager {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.portfolioItems = document.querySelectorAll('.portfolio-item');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
    }
    
    bindEvents() {
        this.filterButtons.forEach(btn => {
            btn.addEventListener('click', () => this.filterItems(btn));
        });
    }
    
    filterItems(activeButton) {
        const filter = activeButton.dataset.filter;
        
        // Update active button
        this.filterButtons.forEach(btn => btn.classList.remove('filter-btn--active'));
        activeButton.classList.add('filter-btn--active');
        
        // Filter items
        this.portfolioItems.forEach(item => {
            const itemCategories = item.dataset.category?.split(' ') || [];
            const shouldShow = filter === 'all' || itemCategories.includes(filter);
            
            if (shouldShow) {
                item.style.display = 'block';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'translateY(0)';
                }, 50);
            } else {
                item.style.opacity = '0';
                item.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    item.style.display = 'none';
                }, CONFIG.animationDuration);
            }
        });
    }
}

// === GESTIONNAIRE DE FORMULAIRES ===
class FormManager {
    constructor() {
        this.contactForm = document.querySelector('#contactForm');
        this.formInputs = document.querySelectorAll('.form__input, .form__select, .form__textarea');
        
        this.init();
    }
    
    init() {
        this.bindEvents();
        this.setupValidation();
    }
    
    bindEvents() {
        this.contactForm?.addEventListener('submit', (e) => this.handleSubmit(e));
        
        this.formInputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearErrors(input));
        });
    }
    
    setupValidation() {
        // Add validation styles
        const style = document.createElement('style');
        style.textContent = `
            .form__input.error,
            .form__select.error,
            .form__textarea.error {
                border-color: #ef4444 !important;
                box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
            }
            
            .form__error {
                color: #ef4444;
                font-size: 0.875rem;
                margin-top: 0.5rem;
                display: block;
            }
            
            .form__success {
                background: rgba(16, 185, 129, 0.1);
                border: 1px solid #10b981;
                color: #10b981;
                padding: 1rem;
                border-radius: 0.5rem;
                margin-bottom: 1rem;
            }
        `;
        document.head.appendChild(style);
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';
        
        // Remove previous errors
        this.clearErrors(field);
        
        // Required field validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'Ce champ est requis';
        }
        
        // Email validation
        if (fieldName === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Veuillez entrer un email valide';
            }
        }
        
        // Phone validation
        if (fieldName === 'phone' && value) {
            const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Veuillez entrer un numéro de téléphone valide';
            }
        }
        
        // Show error if invalid
        if (!isValid) {
            this.showError(field, errorMessage);
        }
        
        return isValid;
    }
    
    showError(field, message) {
        field.classList.add('error');
        
        // Remove existing error message
        const existingError = field.parentNode.querySelector('.form__error');
        if (existingError) {
            existingError.remove();
        }
        
        // Add new error message
        const errorElement = document.createElement('span');
        errorElement.className = 'form__error';
        errorElement.textContent = message;
        field.parentNode.appendChild(errorElement);
    }
    
    clearErrors(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.form__error');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    async handleSubmit(e) {
        e.preventDefault();
        
        // Validate all fields
        let isFormValid = true;
        this.formInputs.forEach(input => {
            if (!this.validateField(input)) {
                isFormValid = false;
            }
        });
        
        if (!isFormValid) {
            return;
        }
        
        // Show loading state
        const submitBtn = this.contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Envoi en cours...';
        submitBtn.disabled = true;
        
        try {
            // Simulate form submission
            await this.simulateSubmission();
            
            // Show success message
            this.showSuccess();
            this.contactForm.reset();
            
        } catch (error) {
            console.error('Erreur lors de l\'envoi:', error);
            this.showError(this.contactForm, 'Une erreur est survenue. Veuillez réessayer.');
        } finally {
            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    }
    
    async simulateSubmission() {
        return new Promise((resolve) => {
            setTimeout(resolve, 2000);
        });
    }
    
    showSuccess() {
        const successMessage = document.createElement('div');
        successMessage.className = 'form__success';
        successMessage.textContent = 'Votre message a été envoyé avec succès ! Nous vous recontacterons bientôt.';
        
        this.contactForm.insertBefore(successMessage, this.contactForm.firstChild);
        
        setTimeout(() => {
            successMessage.remove();
        }, 5000);
    }
}

// === GESTIONNAIRE D'ANIMATIONS ===
class AnimationManager {
    constructor() {
        this.observer = null;
        this.animatedElements = [];
        
        this.init();
    }
    
    init() {
        this.setupIntersectionObserver();
        this.setupScrollAnimations();
        this.setupCounterAnimations();
        this.setupParallaxEffects();
    }
    
    setupIntersectionObserver() {
        const options = {
            threshold: CONFIG.observerThreshold,
            rootMargin: '0px 0px -50px 0px'
        };
        
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateElement(entry.target);
                }
            });
        }, options);
        
        // Observe all animatable elements
        const elements = document.querySelectorAll([
            '.service-card',
            '.portfolio-item',
            '.team-member',
            '.feature',
            '.stat-card',
            '.contact-card'
        ].join(','));
        
        elements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            this.observer.observe(el);
        });
    }
    
    animateElement(element) {
        const delay = this.animatedElements.length * 100;
        
        setTimeout(() => {
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, delay);
        
        this.animatedElements.push(element);
        this.observer.unobserve(element);
    }
    
    setupScrollAnimations() {
        window.addEventListener('scroll', this.throttle(() => {
            this.updateParallax();
        }, 16));
    }
    
    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat__number, .stat-card__number');
        
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/\D/g, ''));
            const suffix = counter.textContent.replace(/\d/g, '');
            
            this.observer?.observe(counter);
            
            counter.addEventListener('animate', () => {
                this.animateCounter(counter, 0, target, suffix, 2000);
            });
        });
    }
    
    animateCounter(element, start, end, suffix, duration) {
        const startTime = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(start + (end - start) * this.easeOutQuart(progress));
            element.textContent = current + suffix;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    }
    
    setupParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero__particles');
        
        parallaxElements.forEach(el => {
            el.dataset.speed = '0.5';
        });
    }
    
    updateParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('[data-speed]');
        
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.dataset.speed);
            const yPos = -(scrolled * speed);
            el.style.transform = `translateY(${yPos}px)`;
        });
    }
    
    easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }
    
    throttle(func, delay) {
        let lastCall = 0;
        return function (...args) {
            const now = Date.now();
            if (now - lastCall >= delay) {
                lastCall = now;
                func.apply(this, args);
            }
        };
    }
}

// === GESTIONNAIRE D'ÉTAT ===
class StateManager {
    constructor() {
        this.state = {
            isLoading: true,
            currentSection: 'accueil',
            theme: 'light'
        };
        
        this.init();
    }
    
    init() {
        this.setupPreloader();
        this.setupTheme();
    }
    
    setupPreloader() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.state.isLoading = false;
                document.body.classList.add('loaded');
                
                // Trigger entrance animations
                this.triggerEntranceAnimations();
            }, 500);
        });
    }
    
    setupTheme() {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        this.state.theme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
        
        if (this.state.theme === 'dark') {
            document.documentElement.classList.add('dark');
        }
    }
    
    triggerEntranceAnimations() {
        const heroElements = document.querySelectorAll('.hero__text > *');
        
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 200);
        });
    }
}

// === UTILITAIRES ===
class Utils {
    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
    
    static throttle(func, limit) {
        let inThrottle;
        return function (...args) {
            if (!inThrottle) {
                func.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
    
    static generateId() {
        return Math.random().toString(36).substr(2, 9);
    }
    
    static formatDate(date) {
        return new Intl.DateTimeFormat('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    }
}

// === INITIALISATION DE L'APPLICATION ===
class App {
    constructor() {
        this.managers = {};
        this.isInitialized = false;
    }
    
    async init() {
        if (this.isInitialized) return;
        
        try {
            // Initialize managers
            this.managers.state = new StateManager();
            this.managers.navigation = new NavigationManager();
            this.managers.portfolio = new PortfolioManager();
            this.managers.form = new FormManager();
            this.managers.animation = new AnimationManager();
            
            this.isInitialized = true;
            console.log('✅ Site Vitrine initialisé avec succès');
            
        } catch (error) {
            console.error('❌ Erreur lors de l\'initialisation:', error);
        }
    }
    
    getManager(name) {
        return this.managers[name];
    }
}

// === DÉMARRAGE DE L'APPLICATION ===
const app = new App();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}

// Global app access
window.SiteVitrine = app;

// === GESTION DES ERREURS GLOBALES ===
window.addEventListener('error', (e) => {
    console.error('Erreur JavaScript:', e.error);
});

window.addEventListener('unhandledrejection', (e) => {
    console.error('Promise non gérée:', e.reason);
});

// === PERFORMANCE MONITORING ===
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
            console.log(`⚡ Site chargé en ${loadTime}ms`);
        }, 0);
    });
}

// Utilitaires
const utils = {
    // Debounce function
    debounce(func, delay) {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => func.apply(this, args), delay);
        };
    },

    // Animation d'apparition avec Intersection Observer
    observeElements(selector, callback, options = {}) {
        const defaultOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver(callback, { ...defaultOptions, ...options });
        document.querySelectorAll(selector).forEach(el => observer.observe(el));
        
        return observer;
    },

    // Smooth scroll avec offset
    smoothScrollTo(target, offset = CONFIG.scrollOffset) {
        const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
        if (!targetElement) return;

        const targetPosition = targetElement.offsetTop - offset;
        window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
        });
    }
};

// Gestionnaire de navigation
class NavigationManager {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navToggle = document.querySelector('.nav-toggle');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.isMenuOpen = false;
        
        this.init();
    }

    init() {
        this.setupScrollEffect();
        this.setupMobileMenu();
        this.setupSmoothScroll();
        this.setupActiveLink();
    }

    setupScrollEffect() {
        const handleScroll = utils.debounce(() => {
            if (window.scrollY > 50) {
                this.navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                this.navbar.style.borderBottomColor = 'rgba(229, 231, 235, 0.8)';
            } else {
                this.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
                this.navbar.style.borderBottomColor = 'var(--gray-200)';
            }
        }, CONFIG.debounceDelay);

        window.addEventListener('scroll', handleScroll);
    }

    setupMobileMenu() {
        if (!this.navToggle || !this.navMenu) return;

        this.navToggle.addEventListener('click', () => {
            this.toggleMobileMenu();
        });

        // Fermer le menu lors du clic sur un lien
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.isMenuOpen) {
                    this.closeMobileMenu();
                }
            });
        });

        // Fermer le menu lors du clic en dehors
        document.addEventListener('click', (e) => {
            if (this.isMenuOpen && !this.navbar.contains(e.target)) {
                this.closeMobileMenu();
            }
        });

        // Fermer le menu avec la touche Escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isMenuOpen) {
                this.closeMobileMenu();
            }
        });
    }

    toggleMobileMenu() {
        if (this.isMenuOpen) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }

    openMobileMenu() {
        this.navMenu.classList.add('active');
        this.navToggle.classList.add('active');
        this.isMenuOpen = true;
        document.body.style.overflow = 'hidden'; // Empêcher le scroll
    }

    closeMobileMenu() {
        this.navMenu.classList.remove('active');
        this.navToggle.classList.remove('active');
        this.isMenuOpen = false;
        document.body.style.overflow = ''; // Restaurer le scroll
    }

    setupSmoothScroll() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    utils.smoothScrollTo(href);
                }
            });
        });
    }

    setupActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        
        const handleScroll = utils.debounce(() => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - CONFIG.scrollOffset - 100;
                const sectionHeight = section.offsetHeight;
                
                if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            this.navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        }, CONFIG.debounceDelay);

        window.addEventListener('scroll', handleScroll);
    }
}

// Gestionnaire du portfolio
class PortfolioManager {
    constructor() {
        this.filterButtons = document.querySelectorAll('.filter-btn');
        this.portfolioItems = document.querySelectorAll('.portfolio-item');
        
        this.init();
    }

    init() {
        this.setupFilters();
        this.setupAnimations();
    }

    setupFilters() {
        this.filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                const filter = button.getAttribute('data-filter');
                this.filterPortfolio(filter);
                this.updateActiveFilter(button);
            });
        });
    }

    filterPortfolio(filter) {
        this.portfolioItems.forEach((item, index) => {
            const category = item.getAttribute('data-category');
            const shouldShow = filter === 'all' || category === filter;
            
            // Animation de sortie
            item.style.transform = 'scale(0.8)';
            item.style.opacity = '0';
            
            setTimeout(() => {
                if (shouldShow) {
                    item.style.display = 'block';
                    // Animation d'entrée
                    setTimeout(() => {
                        item.style.transform = 'scale(1)';
                        item.style.opacity = '1';
                    }, 50);
                } else {
                    item.style.display = 'none';
                }
            }, 150 + (index * 50)); // Décalage pour effet cascade
        });
    }

    updateActiveFilter(activeButton) {
        this.filterButtons.forEach(btn => btn.classList.remove('active'));
        activeButton.classList.add('active');
    }

    setupAnimations() {
        // Animation au survol des items
        this.portfolioItems.forEach(item => {
            item.addEventListener('mouseenter', () => {
                item.style.transform = 'translateY(-10px) scale(1.02)';
            });
            
            item.addEventListener('mouseleave', () => {
                item.style.transform = 'translateY(0) scale(1)';
            });
        });
    }
}

// Gestionnaire de formulaires
class FormManager {
    constructor() {
        this.contactForm = document.querySelector('#contact-form');
        this.init();
    }

    init() {
        if (!this.contactForm) return;
        
        this.setupValidation();
        this.setupSubmission();
        this.setupInteractiveElements();
    }

    setupValidation() {
        const inputs = this.contactForm.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearErrors(input));
        });
    }

    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        const name = field.name;
        let isValid = true;
        let message = '';

        // Validation selon le type de champ
        switch (name) {
            case 'name':
                if (value.length < 2) {
                    isValid = false;
                    message = 'Le nom doit contenir au moins 2 caractères';
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    message = 'Veuillez entrer une adresse email valide';
                }
                break;
            case 'phone':
                const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
                if (value && !phoneRegex.test(value)) {
                    isValid = false;
                    message = 'Veuillez entrer un numéro de téléphone valide';
                }
                break;
            case 'message':
                if (value.length < 10) {
                    isValid = false;
                    message = 'Le message doit contenir au moins 10 caractères';
                }
                break;
        }

        this.showFieldStatus(field, isValid, message);
        return isValid;
    }

    showFieldStatus(field, isValid, message = '') {
        const formGroup = field.closest('.form-group');
        const errorElement = formGroup.querySelector('.field-error') || this.createErrorElement();
        
        // Supprimer les classes existantes
        field.classList.remove('field-valid', 'field-invalid');
        
        if (field.value.trim()) {
            if (isValid) {
                field.classList.add('field-valid');
                errorElement.textContent = '';
                errorElement.style.display = 'none';
            } else {
                field.classList.add('field-invalid');
                errorElement.textContent = message;
                errorElement.style.display = 'block';
                if (!formGroup.contains(errorElement)) {
                    formGroup.appendChild(errorElement);
                }
            }
        }
    }

    createErrorElement() {
        const error = document.createElement('div');
        error.className = 'field-error';
        error.style.cssText = `
            color: var(--error);
            font-size: 0.875rem;
            margin-top: 0.5rem;
            display: none;
        `;
        return error;
    }

    clearErrors(field) {
        field.classList.remove('field-invalid');
        const errorElement = field.closest('.form-group').querySelector('.field-error');
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    setupSubmission() {
        this.contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            // Valider tous les champs
            const inputs = this.contactForm.querySelectorAll('input[required], textarea[required], select[required]');
            let isFormValid = true;
            
            inputs.forEach(input => {
                if (!this.validateField(input)) {
                    isFormValid = false;
                }
            });

            if (!isFormValid) {
                this.showFormMessage('Veuillez corriger les erreurs avant de soumettre le formulaire.', 'error');
                return;
            }

            await this.submitForm();
        });
    }

    async submitForm() {
        const submitBtn = this.contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        
        // État de chargement
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<span class="loading-spinner"></span> Envoi en cours...';
        
        try {
            // Simuler l'envoi (remplacer par votre logique d'envoi)
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // Succès
            this.showFormMessage('Message envoyé avec succès ! Nous vous recontacterons bientôt.', 'success');
            this.contactForm.reset();
            
        } catch (error) {
            // Erreur
            this.showFormMessage('Une erreur est survenue. Veuillez réessayer plus tard.', 'error');
        } finally {
            // Restaurer le bouton
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
        }
    }

    showFormMessage(message, type) {
        const messageElement = document.querySelector('.form-message') || this.createMessageElement();
        
        messageElement.textContent = message;
        messageElement.className = `form-message form-message--${type}`;
        messageElement.style.display = 'block';
        
        if (!this.contactForm.contains(messageElement)) {
            this.contactForm.insertBefore(messageElement, this.contactForm.firstChild);
        }

        // Masquer le message après 5 secondes
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }

    createMessageElement() {
        const message = document.createElement('div');
        message.className = 'form-message';
        message.style.cssText = `
            padding: 1rem;
            border-radius: var(--radius);
            margin-bottom: 1.5rem;
            font-weight: 500;
            display: none;
        `;
        return message;
    }

    setupInteractiveElements() {
        // Animation des checkboxes
        const checkboxes = this.contactForm.querySelectorAll('.checkbox input');
        checkboxes.forEach(checkbox => {
            checkbox.addEventListener('change', () => {
                const checkmark = checkbox.nextElementSibling;
                if (checkbox.checked) {
                    checkmark.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        checkmark.style.transform = 'scale(1)';
                    }, 150);
                }
            });
        });
    }
}

// Gestionnaire d'animations et d'effets visuels
class AnimationManager {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupParallaxEffects();
        this.setupCounterAnimations();
        this.setupBackToTop();
        this.setupTypingEffect();
    }

    setupScrollAnimations() {
        // Animation des éléments au scroll
        utils.observeElements('.service-card, .portfolio-item, .team-member', (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }
            });
        });

        // Préparer les éléments pour l'animation
        document.querySelectorAll('.service-card, .portfolio-item, .team-member').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
    }

    setupParallaxEffects() {
        const handleScroll = utils.debounce(() => {
            const scrolled = window.pageYOffset;
            const parallaxElements = document.querySelectorAll('.hero-particles');
            
            parallaxElements.forEach(element => {
                const speed = 0.5;
                element.style.transform = `translateY(${scrolled * speed}px)`;
            });
        }, 10);

        window.addEventListener('scroll', handleScroll);
    }

    setupCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number');
        
        utils.observeElements('.stat-number', (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                }
            });
        });
    }

    animateCounter(element) {
        const target = parseInt(element.textContent.replace(/\D/g, ''));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                element.textContent = Math.floor(current) + (element.textContent.includes('+') ? '+' : '');
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target + (element.textContent.includes('+') ? '+' : '');
            }
        };
        
        updateCounter();
    }

    setupBackToTop() {
        const backToTop = document.querySelector('.back-to-top');
        if (!backToTop) return;

        const handleScroll = utils.debounce(() => {
            if (window.scrollY > 400) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }, CONFIG.debounceDelay);

        backToTop.addEventListener('click', () => {
            utils.smoothScrollTo('body', 0);
        });

        window.addEventListener('scroll', handleScroll);
    }

    setupTypingEffect() {
        const typeElement = document.querySelector('.typing-text');
        if (!typeElement) return;

        const texts = [
            'sites web modernes',
            'applications mobiles',
            'expériences digitales',
            'solutions sur mesure'
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        
        const typeSpeed = 100;
        const deleteSpeed = 50;
        const pauseTime = 2000;
        
        const type = () => {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typeElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typeElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
            }
            
            let speed = isDeleting ? deleteSpeed : typeSpeed;
            
            if (!isDeleting && charIndex === currentText.length) {
                speed = pauseTime;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
            
            setTimeout(type, speed);
        };
        
        type();
    }
}

// Initialisation de l'application
class App {
    constructor() {
        this.init();
    }

    init() {
        // Attendre que le DOM soit entièrement chargé
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.startApp());
        } else {
            this.startApp();
        }
    }

    startApp() {
        try {
            // Initialiser tous les gestionnaires
            this.navigation = new NavigationManager();
            this.portfolio = new PortfolioManager();
            this.forms = new FormManager();
            this.animations = new AnimationManager();

            // Ajouter les styles CSS dynamiques
            this.addDynamicStyles();

            console.log('🚀 AgenceWeb Pro - Application initialisée avec succès !');
            
        } catch (error) {
            console.error('❌ Erreur lors de l\'initialisation:', error);
        }
    }

    addDynamicStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .loading-spinner {
                display: inline-block;
                width: 14px;
                height: 14px;
                border: 2px solid rgba(255, 255, 255, 0.3);
                border-radius: 50%;
                border-top-color: white;
                animation: spin 1s ease-in-out infinite;
            }
            
            .field-valid {
                border-color: var(--success) !important;
                box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1) !important;
            }
            
            .field-invalid {
                border-color: var(--error) !important;
                box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1) !important;
            }
            
            .form-message--success {
                background: rgba(16, 185, 129, 0.1);
                color: var(--success);
                border: 1px solid rgba(16, 185, 129, 0.2);
            }
            
            .form-message--error {
                background: rgba(239, 68, 68, 0.1);
                color: var(--error);
                border: 1px solid rgba(239, 68, 68, 0.2);
            }
            
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
}

// Lancer l'application
new App();
