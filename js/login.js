document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    const loginContainer = document.querySelector('.login-container');
    
    // Validar credenciales
    if (username === 'yeymi' && password === 'amor') {
        // Login exitoso
        errorMessage.classList.add('hidden');
        loginContainer.style.transform = 'scale(1.05)';
        loginContainer.style.transition = 'transform 0.3s ease';
        
        setTimeout(() => {
            // Guardar sesión en sessionStorage
            sessionStorage.setItem('loggedIn', 'true');
            
            // Redirigir a la página principal
            window.location.href = 'index.html';
        }, 300);
    } else {
        // Login fallido
        errorMessage.classList.remove('hidden');
        loginContainer.classList.add('error-shake');
        
        setTimeout(() => {
            loginContainer.classList.remove('error-shake');
        }, 500);
        
        // Limpiar campos
        document.getElementById('password').value = '';
    }
});

// Verificar si ya está logueado al cargar la página
window.addEventListener('load', function() {
    if (sessionStorage.getItem('loggedIn') === 'true') {
        window.location.href = 'index.html';
    }
});
