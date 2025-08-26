// Funcionalidad del carrito de compras para todas las páginas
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
    
    // Función para mostrar notificaciones
    window.showNotification = function(message) {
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
    };
    
    // Añadir event listeners a los botones de "Añadir al carrito" si existen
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
            if (window.showNotification) {
                window.showNotification(`${name} añadido al carrito`);
            } else {
                alert(`${name} añadido al carrito`);
            }
        });
    });
});