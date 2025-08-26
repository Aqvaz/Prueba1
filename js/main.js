document.addEventListener('DOMContentLoaded', function() {
    // Configuración inicial
    const config = {
        scrollOffset: 80,
        animationThreshold: 0.3,
        animationDuration: 600
    };

    // Utilidades
    const utils = {
        // Manejo de clases de forma más eficiente
        toggleActiveClass(elements, activeElement) {
            elements.forEach(el => el.classList.remove('active'));
            if (activeElement) activeElement.classList.add('active');
        },
        
        // Validación de email mejorada
        isValidEmail(email) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        },
        
        // Crear elemento de notificación
        createNotification(message, type = 'success') {
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            notification.textContent = message;
            notification.style.position = 'fixed';
            notification.style.bottom = '20px';
            notification.style.right = '20px';
            notification.style.padding = '15px 25px';
            notification.style.backgroundColor = type === 'success' ? '#4CAF50' : '#F44336';
            notification.style.color = 'white';
            notification.style.borderRadius = '4px';
            notification.style.boxShadow = '0 4px 8px rgba(0,0,0,0.2)';
            notification.style.zIndex = '1000';
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(20px)';
            notification.style.transition = `opacity ${config.animationDuration}ms, transform ${config.animationDuration}ms`;
            
            document.body.appendChild(notification);
            
            // Animar entrada
            setTimeout(() => {
                notification.style.opacity = '1';
                notification.style.transform = 'translateY(0)';
            }, 10);
            
            // Remover después de un tiempo
            setTimeout(() => {
                notification.style.opacity = '0';
                notification.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.parentNode.removeChild(notification);
                    }
                }, config.animationDuration);
            }, 3000);
        }
    };

    // Módulo de navegación
    const navigationModule = {
        init() {
            this.setupActivePage();
            this.setupNavClickHandlers();
        },
        
        setupActivePage() {
            const currentPath = window.location.pathname;
            const navLinks = document.querySelectorAll('nav ul li a');
            
            navLinks.forEach(link => {
                const linkPath = link.getAttribute('href');
                if (linkPath === currentPath || 
                    (linkPath !== '#' && currentPath.includes(linkPath))) {
                    utils.toggleActiveClass(navLinks, link);
                }
            });
        },
        
        setupNavClickHandlers() {
            const navLinks = document.querySelectorAll('nav ul li a');
            
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    // Si es un enlace interno, no cambiamos la clase active
                    if (this.getAttribute('href').startsWith('#')) return;
                    
                    utils.toggleActiveClass(navLinks, this);
                });
            });
        }
    };

    // Módulo de formulario
    const formModule = {
        init() {
            this.setupNewsletterForm();
        },
        
        setupNewsletterForm() {
            const newsletterForm = document.querySelector('.newsletter-form');
            if (!newsletterForm) return;
            
            newsletterForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const emailInput = this.querySelector('input[type="email"]');
                const email = emailInput.value.trim();
                
                if (!email) {
                    utils.createNotification('Por favor, introduce tu email', 'error');
                    return;
                }
                
                if (!utils.isValidEmail(email)) {
                    utils.createNotification('Por favor, introduce un email válido', 'error');
                    return;
                }
                
                // Aquí normalmente enviarías el email a un servidor
                // Simulamos el envío
                setTimeout(() => {
                    utils.createNotification(`¡Gracias por suscribirte con el email: ${email}!`);
                    emailInput.value = '';
                }, 500);
            });
        }
    };

    // Módulo de scroll
    const scrollModule = {
        init() {
            this.setupSmoothScroll();
            this.setupScrollAnimations();
        },
        
        setupSmoothScroll() {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    const targetId = this.getAttribute('href');
                    
                    if (targetId === '#') return;
                    
                    const targetElement = document.querySelector(targetId);
                    
                    if (targetElement) {
                        window.scrollTo({
                            top: targetElement.offsetTop - config.scrollOffset,
                            behavior: 'smooth'
                        });
                    }
                });
            });
        },
        
        setupScrollAnimations() {
            // Usamos Intersection Observer para mejor rendimiento
            const observerOptions = {
                threshold: config.animationThreshold,
                rootMargin: '0px 0px -50px 0px'
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                        // Una vez animado, dejamos de observar
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);
            
            // Establecer estilos iniciales y observar elementos
            const animatedElements = document.querySelectorAll('.artwork-card, .artist-card, .exhibition-card');
            
            animatedElements.forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(20px)';
                element.style.transition = `opacity ${config.animationDuration}ms ease, transform ${config.animationDuration}ms ease`;
                observer.observe(element);
            });
        }
    };

    // Inicializar todos los módulos
    navigationModule.init();
    formModule.init();
    scrollModule.init();
});