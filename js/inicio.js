document.addEventListener('DOMContentLoaded', function() {
    // Carrusel simple para la sección hero
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        // Array de imágenes de fondo para el carrusel
        const backgrounds = [
            'https://picsum.photos/seed/gallery1/1600/800.jpg',
            'https://picsum.photos/seed/gallery2/1600/800.jpg',
            'https://picsum.photos/seed/gallery3/1600/800.jpg'
        ];
        
        let currentBg = 0;
        
        // Función para cambiar el fondo
        function changeBackground() {
            currentBg = (currentBg + 1) % backgrounds.length;
            heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('${backgrounds[currentBg]}')`;
        }
        
        // Cambiar el fondo cada 5 segundos
        setInterval(changeBackground, 5000);
    }
    
    // Animación para las tarjetas de obras destacadas
    const artworkCards = document.querySelectorAll('.artwork-card');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    artworkCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Contador para la próxima exposición (si existe)
    const countdownElement = document.querySelector('.countdown');
    if (countdownElement) {
        // Fecha de la próxima exposición (formato: YYYY-MM-DD)
        const exhibitionDate = new Date('2023-07-15T00:00:00');
        
        function updateCountdown() {
            const now = new Date();
            const timeLeft = exhibitionDate - now;
            
            if (timeLeft > 0) {
                const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
                const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
                const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
                
                countdownElement.innerHTML = `
                    <div class="countdown-item">
                        <span class="countdown-number">${days}</span>
                        <span class="countdown-label">Días</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${hours}</span>
                        <span class="countdown-label">Horas</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${minutes}</span>
                        <span class="countdown-label">Minutos</span>
                    </div>
                    <div class="countdown-item">
                        <span class="countdown-number">${seconds}</span>
                        <span class="countdown-label">Segundos</span>
                    </div>
                `;
            } else {
                countdownElement.innerHTML = '<p>¡La exposición ya ha comenzado!</p>';
            }
        }
        
        // Actualizar el contador cada segundo
        updateCountdown();
        setInterval(updateCountdown, 1000);
    }
});