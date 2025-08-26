document.addEventListener('DOMContentLoaded', function() {
    // Carrusel simple para las imágenes de la exposición actual
    const exhibitionImages = document.querySelectorAll('.exhibition-image img');
    let currentImage = 0;
    
    function nextImage() {
        // Ocultar la imagen actual
        exhibitionImages[currentImage].style.opacity = '0';
        
        // Cambiar a la siguiente imagen
        currentImage = (currentImage + 1) % exhibitionImages.length;
        
        // Mostrar la nueva imagen
        exhibitionImages[currentImage].style.opacity = '1';
    }
    
    // Inicializar el carrusel si hay más de una imagen
    if (exhibitionImages.length > 1) {
        // Ocultar todas las imágenes excepto la primera
        for (let i = 1; i < exhibitionImages.length; i++) {
            exhibitionImages[i].style.opacity = '0';
            exhibitionImages[i].style.transition = 'opacity 1s ease';
        }
        
        // Cambiar la imagen cada 4 segundos
        setInterval(nextImage, 4000);
    }
    
    // Animación para los elementos de la línea de tiempo
    const exhibitionItems = document.querySelectorAll('.exhibition-item');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    exhibitionItems.forEach((item, index) => {
        // Alternar la dirección de la animación
        const direction = index % 2 === 0 ? 'translateX(-50px)' : 'translateX(50px)';
        
        item.style.opacity = '0';
        item.style.transform = direction;
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
    
    // Pestañas para las secciones de la exposición
    const tabButtons = document.querySelectorAll('.exhibition-tab-btn');
    const tabContents = document.querySelectorAll('.exhibition-tab-content');
    
    if (tabButtons.length > 0) {
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                // Show corresponding content
                const tabId = this.getAttribute('data-tab');
                document.getElementById(tabId).classList.add('active');
            });
        });
    }
    
    // Animación para el mapa
    const mapContainer = document.querySelector('.map-container');
    
    if (mapContainer) {
        const mapObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        mapContainer.style.opacity = '0';
        mapContainer.style.transform = 'translateY(20px)';
        mapContainer.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        mapObserver.observe(mapContainer);
    }
});