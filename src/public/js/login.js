document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');

    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const email = document.getElementById('inputEmail').value;
            const password = document.getElementById('inputPassword').value;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ email, password }),
                });

                const data = await response.json();

                if (response.ok) {
                    localStorage.setItem('token', data.token);
                    // Redirigir al dashboard principal
                    window.location.href = 'dashboard.html'; 
                } else {
                    errorMessage.textContent = data.message || 'Error al iniciar sesión';
                    errorMessage.classList.remove('d-none');
                }
            } catch (error) {
                console.error('Error:', error);
                errorMessage.textContent = 'Error de conexión con el servidor';
                errorMessage.classList.remove('d-none');
            }
        });
    }
});
