document.addEventListener('DOMContentLoaded', function() {
    // Obtener el ID del producto de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    
    // Simulación de datos de productos
    const products = {
        1: {
            name: "Euforia Abstracta",
            artist: "Carlos Mendoza",
            category: "Pintura Abstracta",
            price: 2500,
            description: "\"Euforia Abstracta\" es una explosión de colores y formas que captura la esencia de la alegría y la libertad. Esta obra representa un momento de pura euforia, donde las emociones se liberan a través de pinceladas audaces y una composición dinámica.",
            technique: "Mixta sobre lienzo",
            dimensions: "120 x 90 cm",
            year: "2022",
            condition: "Excelente",
            includes: "Certificado de autenticidad",
            images: [
                "https://picsum.photos/seed/artwork1/600/700.jpg",
                "https://picsum.photos/seed/artwork1-detail1/600/700.jpg",
                "https://picsum.photos/seed/artwork1-detail2/600/700.jpg",
                "https://picsum.photos/seed/artwork1-detail3/600/700.jpg"
            ]
        },
        2: {
            name: "Formas en Equilibrio",
            artist: "Elena Rodríguez",
            category: "Escultura Contemporánea",
            price: 3200,
            description: "Esta escultura explora el equilibrio perfecto entre formas opuestas, creando una tensión visual que invita a la reflexión sobre la dualidad y la armonía en el mundo moderno.",
            technique: "Bronce y acero",
            dimensions: "60 x 40 x 30 cm",
            year: "2021",
            condition: "Excelente",
            includes: "Certificado de autenticidad y base de exposición",
            images: [
                "https://picsum.photos/seed/artwork2/600/700.jpg",
                "https://picsum.photos/seed/artwork2-detail1/600/700.jpg",
                "https://picsum.photos/seed/artwork2-detail2/600/700.jpg",
                "https://picsum.photos/seed/artwork2-detail3/600/700.jpg"
            ]
        },
        // Añadir más productos según sea necesario
    };
    
    // Obtener el producto actual
    const product = products[productId];
    
    // Si no existe el producto, redirigir a la tienda
    if (!product) {
        window.location.href = 'tienda.html';
        return;
    }
    
    // Actualizar la información del producto en la página
    document.getElementById('product-name').textContent = product.name;
    document.querySelector('.artist-name').textContent = product.artist;
    document.querySelector('.product-category').textContent = product.category;
    document.getElementById('product-price').textContent = product.price.toFixed(2) + '€';
    document.getElementById('product-description').textContent = product.description;
    document.getElementById('product-technique').textContent = product.technique;
    document.getElementById('product-dimensions').textContent = product.dimensions;
    document.getElementById('product-year').textContent = product.year;
    document.getElementById('product-condition').textContent = product.condition;
    document.getElementById('product-includes').textContent = product.includes;
    
    // Actualizar las imágenes del producto
    const mainImage = document.getElementById('main-product-image');
    const thumbnailImages = document.querySelectorAll('.thumbnail-images img');
    
    // Establecer la imagen principal
    mainImage.src = product.images[0];
    
    // Establecer las miniaturas
    thumbnailImages.forEach((img, index) => {
        img.src = product.images[index];
        
        // Añadir evento click para cambiar la imagen principal
        img.addEventListener('click', function() {
            // Remover la clase active de todas las miniaturas
            thumbnailImages.forEach(thumb => thumb.classList.remove('active'));
            
            // Añadir la clase active a la miniatura clickeada
            this.classList.add('active');
            
            // Cambiar la imagen principal
            mainImage.src = this.src;
        });
    });
    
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
    
    // Control de cantidad
    const decreaseQuantityBtn = document.getElementById('decrease-quantity');
    const increaseQuantityBtn = document.getElementById('increase-quantity');
    const quantityInput = document.getElementById('quantity');
    
    decreaseQuantityBtn.addEventListener('click', function() {
        let value = parseInt(quantityInput.value);
        if (value > 1) {
            quantityInput.value = value - 1;
        }
    });
    
    increaseQuantityBtn.addEventListener('click', function() {
        let value = parseInt(quantityInput.value);
        quantityInput.value = value + 1;
    });
    
    // Añadir al carrito
    const addToCartBtn = document.getElementById('add-to-cart');
    
    addToCartBtn.addEventListener('click', function() {
        const quantity = parseInt(quantityInput.value);
        
        // Verificar si el producto ya está en el carrito
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            // Si ya está, incrementar la cantidad
            existingItem.quantity += quantity;
        } else {
            // Si no está, añadirlo al carrito
            cart.push({
                id: productId,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }
        
        // Guardar en localStorage
        localStorage.setItem('artCart', JSON.stringify(cart));
        
        // Actualizar contador
        updateCartCount();
        
        // Mostrar mensaje de confirmación
        if (window.showNotification) {
            window.showNotification(`${product.name} añadido al carrito`);
        } else {
            alert(`${product.name} añadido al carrito`);
        }
    });
    
    // Lista de deseos (simulación)
    const addToWishlistBtn = document.getElementById('add-to-wishlist');
    
    addToWishlistBtn.addEventListener('click', function() {
        // Simulación de añadir a la lista de deseos
        this.innerHTML = '<i class="fas fa-heart"></i> Añadido a la lista de deseos';
        this.style.color = '#c9a961';
        
        // Mostrar mensaje de confirmación
        if (window.showNotification) {
            window.showNotification(`${product.name} añadido a tu lista de deseos`);
        } else {
            alert(`${product.name} añadido a tu lista de deseos`);
        }
    });
});