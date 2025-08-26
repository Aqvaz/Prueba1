document.addEventListener('DOMContentLoaded', function() {
    // Carrito de compras
    let cart = JSON.parse(localStorage.getItem('artCart')) || [];
    
    // Actualizar contador del carrito
    updateCartCount();
    
    // Función para actualizar el contador del carrito
    function updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        }
    }
    
    // Añadir productos al carrito
    const addToCartButtons = document.querySelectorAll('.btn-add-to-cart');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const name = this.getAttribute('data-name');
            const price = parseFloat(this.getAttribute('data-price'));
            
            // Verificar si el producto ya está en el carrito
            const existingItem = cart.find(item => item.id === id);
            
            if (existingItem) {
                // Si ya está, incrementar la cantidad
                existingItem.quantity += 1;
            } else {
                // Si no está, añadirlo al carrito
                cart.push({
                    id: id,
                    name: name,
                    price: price,
                    quantity: 1
                });
            }
            
            // Guardar en localStorage
            localStorage.setItem('artCart', JSON.stringify(cart));
            
            // Actualizar contador
            updateCartCount();
            
            // Mostrar mensaje de confirmación
            showNotification(`${name} añadido al carrito`);
        });
    });
    
    // Función para mostrar notificaciones
    function showNotification(message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        
        // Añadir estilos
        notification.style.position = 'fixed';
        notification.style.bottom = '20px';
        notification.style.right = '20px';
        notification.style.backgroundColor = '#c9a961';
        notification.style.color = '#fff';
        notification.style.padding = '15px 20px';
        notification.style.borderRadius = '4px';
        notification.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        notification.style.zIndex = '1000';
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        notification.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
        
        // Añadir al DOM
        document.body.appendChild(notification);
        
        // Mostrar notificación
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateY(0)';
        }, 10);
        
        // Ocultar y eliminar después de 3 segundos
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Filtros de productos
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    const artistFilter = document.getElementById('artist-filter');
    const sortFilter = document.getElementById('sort-filter');
    const productCards = document.querySelectorAll('.product-card');
    
    // Función para aplicar filtros
    function applyFilters() {
        const categoryValue = categoryFilter ? categoryFilter.value : 'all';
        const priceValue = priceFilter ? priceFilter.value : 'all';
        const artistValue = artistFilter ? artistFilter.value : 'all';
        
        productCards.forEach(card => {
            let show = true;
            
            // Filtrar por categoría
            if (categoryValue !== 'all' && card.getAttribute('data-category') !== categoryValue) {
                show = false;
            }
            
            // Filtrar por precio
            if (priceValue !== 'all') {
                const price = parseFloat(card.getAttribute('data-price'));
                
                switch(priceValue) {
                    case '0-500':
                        if (price > 500) show = false;
                        break;
                    case '500-1000':
                        if (price < 500 || price > 1000) show = false;
                        break;
                    case '1000-5000':
                        if (price < 1000 || price > 5000) show = false;
                        break;
                    case '5000+':
                        if (price < 5000) show = false;
                        break;
                }
            }
            
            // Filtrar por artista
            if (artistValue !== 'all' && card.getAttribute('data-artist') !== artistValue) {
                show = false;
            }
            
            // Mostrar u ocultar la tarjeta
            if (show) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
        
        // Aplicar ordenamiento
        applySorting();
    }
    
    // Función para aplicar ordenamiento
    function applySorting() {
        const sortValue = sortFilter ? sortFilter.value : 'featured';
        const productsGrid = document.querySelector('.products-grid');
        const visibleCards = Array.from(productCards).filter(card => card.style.display !== 'none');
        
        // Ordenar las tarjetas visibles
        visibleCards.sort((a, b) => {
            switch(sortValue) {
                case 'price-asc':
                    return parseFloat(a.getAttribute('data-price')) - parseFloat(b.getAttribute('data-price'));
                case 'price-desc':
                    return parseFloat(b.getAttribute('data-price')) - parseFloat(a.getAttribute('data-price'));
                case 'newest':
                    return b.getAttribute('data-id') - a.getAttribute('data-id');
                default: // featured
                    return 0;
            }
        });
        
        // Reorganizar las tarjetas en el DOM
        visibleCards.forEach(card => {
            productsGrid.appendChild(card);
        });
    }
    
    // Añadir event listeners a los filtros
    if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
    if (priceFilter) priceFilter.addEventListener('change', applyFilters);
    if (artistFilter) artistFilter.addEventListener('change', applyFilters);
    if (sortFilter) sortFilter.addEventListener('change', applySorting);
    
    // Paginación
    const pageLinks = document.querySelectorAll('.page-link:not(.next)');
    
    pageLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remover clase active de todos los enlaces
            pageLinks.forEach(l => l.classList.remove('active'));
            
            // Añadir clase active al enlace clickeado
            this.classList.add('active');
            
            // Aquí iría la lógica para cargar los productos de la página seleccionada
            // Por ahora, solo es un ejemplo visual
            window.scrollTo({
                top: document.querySelector('.shop-products').offsetTop - 80,
                behavior: 'smooth'
            });
        });
    });
});