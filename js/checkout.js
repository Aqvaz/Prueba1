document.addEventListener('DOMContentLoaded', function() {
    // Carrito de compras
    let cart = JSON.parse(localStorage.getItem('artCart')) || [];
    
    // Verificar si el carrito está vacío
    if (cart.length === 0) {
        window.location.href = 'tienda.html';
        return;
    }
    
    // Elementos del DOM
    const checkoutForm = document.getElementById('checkout-form');
    const orderItemsContainer = document.getElementById('order-items');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxesElement = document.getElementById('taxes');
    const totalElement = document.getElementById('total');
    const creditCardForm = document.getElementById('creditCardForm');
    const paymentMethodRadios = document.querySelectorAll('input[name="paymentMethod"]');
    
    // Renderizar los items del pedido
    renderOrderItems();
    
    function renderOrderItems() {
        // Limpiar el contenedor
        orderItemsContainer.innerHTML = '';
        
        // Variables para calcular los totales
        let subtotal = 0;
        
        // Renderizar cada item del carrito
        cart.forEach(item => {
            const orderItem = document.createElement('div');
            orderItem.className = 'order-item';
            
            // Calcular el subtotal del item
            const itemSubtotal = item.price * item.quantity;
            subtotal += itemSubtotal;
            
            // Crear el contenido del item
            orderItem.innerHTML = `
                <div class="order-item-info">
                    <h4>${item.name}</h4>
                    <p>${item.quantity} x ${item.price.toFixed(2)} €</p>
                </div>
                <div class="order-item-price">${itemSubtotal.toFixed(2)} €</div>
            `;
            
            // Añadir el item al contenedor
            orderItemsContainer.appendChild(orderItem);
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
    }
    
    // Manejar el cambio en el método de pago
    paymentMethodRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'creditCard') {
                creditCardForm.style.display = 'block';
                // Hacer obligatorios los campos de tarjeta de crédito
                document.getElementById('cardNumber').required = true;
                document.getElementById('cardName').required = true;
                document.getElementById('expiryDate').required = true;
                document.getElementById('cvv').required = true;
            } else {
                creditCardForm.style.display = 'none';
                // Hacer opcionales los campos de tarjeta de crédito
                document.getElementById('cardNumber').required = false;
                document.getElementById('cardName').required = false;
                document.getElementById('expiryDate').required = false;
                document.getElementById('cvv').required = false;
            }
        });
    });
    
    // Formatear el número de tarjeta
    const cardNumberInput = document.getElementById('cardNumber');
    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            let value = this.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            this.value = formattedValue;
        });
    }
    
    // Formatear la fecha de caducidad
    const expiryDateInput = document.getElementById('expiryDate');
    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function() {
            let value = this.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
            if (value.length >= 2) {
                value = value.substring(0, 2) + '/' + value.substring(2, 4);
            }
            this.value = value;
        });
    }
    
    // Manejar el envío del formulario
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Recopilar los datos del formulario
        const formData = new FormData(this);
        const paymentMethod = formData.get('paymentMethod');
        
        // Crear objeto con los datos del pedido
        const orderData = {
            items: cart,
            customer: {
                firstName: formData.get('firstName'),
                lastName: formData.get('lastName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                city: formData.get('city'),
                postalCode: formData.get('postalCode'),
                country: formData.get('country')
            },
            shipping: {
                method: 'standard',
                cost: subtotal > 500 ? 0 : 25
            },
            payment: {
                method: paymentMethod,
                status: 'pending'
            },
            comments: formData.get('comments'),
            subtotal: subtotal,
            taxes: subtotal * 0.21,
            total: subtotal + (subtotal * 0.21) + (subtotal > 500 ? 0 : 25),
            date: new Date().toISOString(),
            status: 'pending'
        };
        
        // Si el método de pago es tarjeta de crédito, añadir los datos de la tarjeta
        if (paymentMethod === 'creditCard') {
            orderData.payment.card = {
                number: formData.get('cardNumber'),
                name: formData.get('cardName'),
                expiryDate: formData.get('expiryDate'),
                cvv: formData.get('cvv')
            };
        }
        
        // Procesar el pago (simulación)
        processPayment(orderData);
    });
    
    // Función para procesar el pago (simulación)
    function processPayment(orderData) {
        // Mostrar indicador de carga
        const submitButton = checkoutForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Procesando...';
        submitButton.disabled = true;
        
        // Simular el procesamiento del pago
        setTimeout(() => {
            // Simular una respuesta exitosa
            const paymentSuccessful = Math.random() > 0.2; // 80% de éxito
            
            if (paymentSuccessful) {
                // Guardar el pedido en localStorage
                const orders = JSON.parse(localStorage.getItem('artOrders')) || [];
                orderData.id = 'ORD-' + Date.now();
                orderData.payment.status = 'paid';
                orderData.status = 'confirmed';
                orders.push(orderData);
                localStorage.setItem('artOrders', JSON.stringify(orders));
                
                // Vaciar el carrito
                localStorage.removeItem('artCart');
                
                // Redirigir a la página de confirmación
                window.location.href = 'confirmacion.html?id=' + orderData.id;
            } else {
                // Mostrar mensaje de error
                alert('Ha ocurrido un error al procesar tu pago. Por favor, inténtalo de nuevo.');
                
                // Restaurar el botón
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }
        }, 2000);
    }
});