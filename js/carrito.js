document.addEventListener('DOMContentLoaded', function() {
    // Carrito de compras
    let cart = JSON.parse(localStorage.getItem('artCart')) || [];
    
    // Elementos del DOM
    const cartEmpty = document.getElementById('cart-empty');
    const cartTable = document.getElementById('cart-table');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxesElement = document.getElementById('taxes');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const clearCartBtn = document.getElementById('clear-cart');
    
    // Actualizar contador del carrito
    updateCartCount();
    
    // Función para actualizar el contador del carrito
    function updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            cartCount.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        }
    }
    
    // Renderizar el carrito
    renderCart();
    
    function renderCart() {
        // Verificar si el carrito está vacío
        if (cart.length === 0) {
            cartEmpty.style.display = 'block';
            cartTable.style.display = 'none';
            checkoutBtn.style.display = 'none';
            return;
        }
        
        // Mostrar la tabla del carrito y ocultar el mensaje de carrito vacío
        cartEmpty.style.display = 'none';
        cartTable.style.display = 'block';
        checkoutBtn.style.display = 'inline-block';
        
        // Limpiar el contenedor de items
        cartItemsContainer.innerHTML = '';
        
        // Variables para calcular los totales
        let subtotal = 0;
        
        // Renderizar cada item del carrito
        cart.forEach(item => {
            const row = document.createElement('tr');
            
            // Calcular el subtotal del item
            const itemSubtotal = item.price * item.quantity;
            subtotal += itemSubtotal;
            
            // Crear el contenido de la fila
            row.innerHTML = `
                <td>
                    <div class="product-info">
                        <img src="https://picsum.photos/seed/artwork${item.id}/80/80.jpg" alt="${item.name}">
                        <div class="product-details">
                            <h4>${item.name}</h4>
                            <p>ID: ${item.id}</p>
                        </div>
                    </div>
                </td>
                <td>${item.price.toFixed(2)} €</td>
                <td>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-quantity" data-id="${item.id}">-</button>
                        <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                        <button class="quantity-btn increase-quantity" data-id="${item.id}">+</button>
                    </div>
                </td>
                <td>${itemSubtotal.toFixed(2)} €</td>
                <td>
                    <button class="remove-btn" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </td>
            `;
            
            // Añadir la fila al contenedor
            cartItemsContainer.appendChild(row);
        });
        
        // Calcular impuestos (21% IVA)
        const taxes = subtotal * 0.21;
        
        // Calcular el total
        const shipping = subtotal > 500 ? 0 : 25; // Envío gratis para compras superiores a 500€
        const total = subtotal + taxes + shipping;
        
        // Actualizar los elementos del resumen
        subtotalElement.textContent = `${subtotal.toFixed(2)} €`;
        shippingElement.textContent = shipping === 0 ? 'Gratis' : `${shipping.toFixed(2)} €`;
        taxesElement.textContent = `${taxes.toFixed(2)} €`;
        totalElement.textContent = `${total.toFixed(2)} €`;
        
        // Añadir event listeners a los botones de cantidad
        document.querySelectorAll('.decrease-quantity').forEach(button => {
            button.addEventListener('click', decreaseQuantity);
        });
        
        document.querySelectorAll('.increase-quantity').forEach(button => {
            button.addEventListener('click', increaseQuantity);
        });
        
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', updateQuantity);
        });
        
        // Añadir event listeners a los botones de eliminar
        document.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', removeItem);
        });
    }
    
    // Función para disminuir la cantidad
    function decreaseQuantity() {
        const id = this.getAttribute('data-id');
        const item = cart.find(item => item.id === id);
        
        if (item && item.quantity > 1) {
            item.quantity -= 1;
            saveCart();
            renderCart();
        }
    }
    
    // Función para aumentar la cantidad
    function increaseQuantity() {
        const id = this.getAttribute('data-id');
        const item = cart.find(item => item.id === id);
        
        if (item) {
            item.quantity += 1;
            saveCart();
            renderCart();
        }
    }
    
    // Función para actualizar la cantidad
    function updateQuantity() {
        const id = this.getAttribute('data-id');
        const quantity = parseInt(this.value);
        const item = cart.find(item => item.id === id);
        
        if (item && quantity > 0) {
            item.quantity = quantity;
            saveCart();
            renderCart();
        }
    }
    
    // Función para eliminar un item
    function removeItem() {
        const id = this.getAttribute('data-id');
        cart = cart.filter(item => item.id !== id);
        saveCart();
        renderCart();
        updateCartCount();
    }
    
    // Función para vaciar el carrito
    if (clearCartBtn) {
        clearCartBtn.addEventListener('click', function() {
            if (confirm('¿Estás seguro de que quieres vaciar el carrito?')) {
                cart = [];
                saveCart();
                renderCart();
                updateCartCount();
            }
        });
    }
    
    // Función para guardar el carrito en localStorage
    function saveCart() {
        localStorage.setItem('artCart', JSON.stringify(cart));
    }
});