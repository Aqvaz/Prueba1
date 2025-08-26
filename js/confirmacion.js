document.addEventListener('DOMContentLoaded', function() {
    // Obtener el ID del pedido de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('id');
    
    // Verificar si hay un ID de pedido
    if (!orderId) {
        window.location.href = 'tienda.html';
        return;
    }
    
    // Obtener los pedidos del localStorage
    const orders = JSON.parse(localStorage.getItem('artOrders')) || [];
    
    // Buscar el pedido por ID
    const order = orders.find(o => o.id === orderId);
    
    // Verificar si se encontró el pedido
    if (!order) {
        window.location.href = 'tienda.html';
        return;
    }
    
    // Elementos del DOM
    const orderNumberElement = document.getElementById('order-number');
    const orderDateElement = document.getElementById('order-date');
    const orderTotalElement = document.getElementById('order-total');
    const paymentMethodElement = document.getElementById('payment-method');
    const orderItemsContainer = document.getElementById('order-items');
    const shippingAddressElement = document.getElementById('shipping-address');
    
    // Mostrar los datos del pedido
    orderNumberElement.textContent = order.id;
    orderDateElement.textContent = new Date(order.date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    orderTotalElement.textContent = `${order.total.toFixed(2)} €`;
    
    // Mostrar el método de pago
    switch(order.payment.method) {
        case 'creditCard':
            paymentMethodElement.textContent = 'Tarjeta de Crédito/Débito';
            break;
        case 'paypal':
            paymentMethodElement.textContent = 'PayPal';
            break;
        case 'bankTransfer':
            paymentMethodElement.textContent = 'Transferencia Bancaria';
            break;
        default:
            paymentMethodElement.textContent = order.payment.method;
    }
    
    // Mostrar los items del pedido
    order.items.forEach(item => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        
        orderItem.innerHTML = `
            <div class="order-item-info">
                <h4>${item.name}</h4>
                <p>${item.quantity} x ${item.price.toFixed(2)} €</p>
            </div>
            <div class="order-item-price">${(item.price * item.quantity).toFixed(2)} €</div>
        `;
        
        orderItemsContainer.appendChild(orderItem);
    });
    
    // Mostrar la dirección de envío
    const customer = order.customer;
    shippingAddressElement.innerHTML = `
        <p>${customer.firstName} ${customer.lastName}</p>
        <p>${customer.address}</p>
        <p>${customer.postalCode}, ${customer.city}</p>
        <p>${customer.country}</p>
    `;
});