document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Obtener los valores del formulario
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Validar que todos los campos estén completos
        if (name === '' || email === '' || subject === '' || message === '') {
            showMessage('Por favor, completa todos los campos.', 'error');
            return;
        }
        
        // Validar el formato del email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Por favor, introduce un email válido.', 'error');
            return;
        }
        
        // Simular el envío del formulario
        // En una aplicación real, aquí se haría una petición AJAX al servidor
        setTimeout(function() {
            showMessage('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo lo antes posible.', 'success');
            contactForm.reset();
        }, 1000);
    });
    
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = 'form-message ' + type;
        
        // Ocultar el mensaje después de 5 segundos
        setTimeout(function() {
            formMessage.className = 'form-message';
        }, 5000);
    }
});