/**
 * Lógica del Formulario de Login
 * JamConnect Admin
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elementos del formulario
  const form = document.getElementById('loginForm');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');
  const submitBtn = document.getElementById('submitBtn');

  // ========================================
  // VALIDACIÓN EN TIEMPO REAL
  // ========================================

  // Validar Email (básica)
  emailInput.addEventListener('input', () => {
    const result = EmailValidator.validate(emailInput.value);
    feedbackManager.showFieldFeedback(emailInput, result);
  });

  // Validar Contraseña (básica - solo verificar que no esté vacía)
  passwordInput.addEventListener('input', () => {
    const errors = [];
    if (!passwordInput.value) {
      errors.push('La contraseña es obligatoria');
    }
    
    const result = {
      valid: errors.length === 0,
      errors
    };
    
    feedbackManager.showFieldFeedback(passwordInput, result);
  });

  // ========================================
  // TOGGLE PASSWORD VISIBILITY
  // ========================================

  document.querySelectorAll('.toggle-password').forEach(button => {
    button.addEventListener('click', function() {
      const wrapper = this.parentElement;
      const input = wrapper.querySelector('input');
      
      if (input.type === 'password') {
        input.type = 'text';
        this.textContent = '🙈';
        this.setAttribute('aria-label', 'Ocultar contraseña');
      } else {
        input.type = 'password';
        this.textContent = '👁️';
        this.setAttribute('aria-label', 'Mostrar contraseña');
      }
    });
  });

  // ========================================
  // ENVÍO DEL FORMULARIO
  // ========================================

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validación básica
    const emailResult = EmailValidator.validate(emailInput.value);
    if (!emailResult.valid) {
      feedbackManager.showGlobalError('Por favor, ingresa un correo válido', 'error');
      emailInput.focus();
      return;
    }

    if (!passwordInput.value) {
      feedbackManager.showGlobalError('Por favor, ingresa tu contraseña', 'error');
      passwordInput.focus();
      return;
    }

    // Deshabilitar botón durante el envío
    submitBtn.disabled = true;
    submitBtn.textContent = 'Iniciando sesión...';

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: EmailValidator.normalize(emailInput.value),
          password: passwordInput.value
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Guardar token y datos del usuario
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Mostrar mensaje de éxito
        feedbackManager.showSuccess('¡Login exitoso! Redirigiendo...', { autoHide: false });
        
        // Redirigir según el rol del usuario
        setTimeout(() => {
          // Si el usuario es admin, ir al dashboard de admin
          // Si es usuario regular, ir al dashboard de usuario
          if (data.user && data.user.isAdmin) {
            window.location.href = 'dashboard.html';
          } else {
            window.location.href = 'user-dashboard.html';
          }
        }, 1000);
      } else {
        handleServerError(response.status, data);
      }
    } catch (error) {
      console.error('Error:', error);
      feedbackManager.showGlobalError(
        'No se pudo conectar con el servidor. Verifica tu conexión a internet.',
        'error',
        { showRetry: true, autoHide: false }
      );
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Iniciar Sesión';
    }
  });

  // ========================================
  // MANEJO DE ERRORES DEL SERVIDOR
  // ========================================

  function handleServerError(status, data) {
    switch (status) {
      case 400:
        // Errores de validación
        feedbackManager.showGlobalError(
          data.message || 'Datos inválidos. Verifica tu correo y contraseña.',
          'error'
        );
        break;

      case 401:
        // Credenciales inválidas (mensaje genérico por seguridad)
        feedbackManager.showGlobalError(
          'Correo o contraseña incorrectos',
          'error'
        );
        // Limpiar contraseña por seguridad
        passwordInput.value = '';
        passwordInput.focus();
        break;

      case 500:
      case 503:
        feedbackManager.showGlobalError(
          'Error del servidor. Por favor, intenta de nuevo más tarde.',
          'error',
          { showRetry: true, autoHide: false }
        );
        break;

      default:
        feedbackManager.showGlobalError(
          data.message || 'Ocurrió un error inesperado',
          'error'
        );
    }
  }

  // ========================================
  // NAVEGACIÓN CON TECLADO
  // ========================================

  // Enter en el campo de contraseña envía el formulario
  passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    }
  });
});
