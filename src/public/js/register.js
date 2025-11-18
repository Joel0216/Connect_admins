/**
 * Lógica del Formulario de Registro
 * JamConnect Admin
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elementos del formulario
  const form = document.getElementById('registerForm');
  const emailInput = document.getElementById('email');
  const fullNameInput = document.getElementById('fullName');
  const passwordInput = document.getElementById('password');
  const confirmPasswordInput = document.getElementById('confirmPassword');
  const submitBtn = document.getElementById('submitBtn');

  // Estado de validación
  const validationState = {
    email: false,
    fullName: false,
    password: false,
    confirmPassword: false
  };

  // Inicializar tooltips
  tooltipManager.init();

  // ========================================
  // VALIDACIÓN EN TIEMPO REAL
  // ========================================

  // Validar Email
  emailInput.addEventListener('input', () => {
    const result = EmailValidator.validate(emailInput.value);
    feedbackManager.showFieldFeedback(emailInput, result);
    feedbackManager.updateCharCounter(emailInput, 255);
    validationState.email = result.valid;
    updateSubmitButton();
  });

  // Validar Nombre Completo
  fullNameInput.addEventListener('input', () => {
    const result = FullNameValidator.validate(fullNameInput.value);
    feedbackManager.showFieldFeedback(fullNameInput, result);
    feedbackManager.updateCharCounter(fullNameInput, 255);
    validationState.fullName = result.valid;
    updateSubmitButton();
  });

  // Validar Contraseña
  passwordInput.addEventListener('input', () => {
    const result = PasswordValidator.validate(passwordInput.value);
    feedbackManager.showFieldFeedback(passwordInput, result);
    
    // Actualizar indicador de fortaleza
    const strengthContainer = document.getElementById('password-strength');
    feedbackManager.showPasswordStrength(result.strength, strengthContainer);
    
    validationState.password = result.valid;
    
    // Re-validar confirmación si ya tiene valor
    if (confirmPasswordInput.value) {
      validateConfirmPassword();
    }
    
    updateSubmitButton();
  });

  // Validar Confirmar Contraseña
  confirmPasswordInput.addEventListener('input', validateConfirmPassword);

  function validateConfirmPassword() {
    const errors = [];
    const confirmValue = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;

    if (!confirmValue) {
      errors.push('Debes confirmar tu contraseña');
    } else if (confirmValue !== passwordValue) {
      errors.push('Las contraseñas no coinciden');
    }

    const result = {
      valid: errors.length === 0,
      errors
    };

    feedbackManager.showFieldFeedback(confirmPasswordInput, result);
    validationState.confirmPassword = result.valid;
    updateSubmitButton();
  }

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
  // HABILITAR/DESHABILITAR BOTÓN SUBMIT
  // ========================================

  function updateSubmitButton() {
    const allValid = Object.values(validationState).every(v => v === true);
    submitBtn.disabled = !allValid;
  }

  // ========================================
  // ENVÍO DEL FORMULARIO
  // ========================================

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validar todos los campos una vez más
    const emailResult = EmailValidator.validate(emailInput.value);
    const fullNameResult = FullNameValidator.validate(fullNameInput.value);
    const passwordResult = PasswordValidator.validate(passwordInput.value);

    if (!emailResult.valid || !fullNameResult.valid || !passwordResult.valid || !validationState.confirmPassword) {
      feedbackManager.showGlobalError('Por favor, corrige los errores en el formulario', 'error');
      return;
    }

    // Deshabilitar botón durante el envío
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creando cuenta...';

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: EmailValidator.normalize(emailInput.value),
          password: passwordInput.value,
          fullName: FullNameValidator.normalize(fullNameInput.value)
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Guardar token y datos del usuario
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        // Mostrar mensaje de éxito
        feedbackManager.showSuccess('¡Cuenta creada exitosamente! Redirigiendo...', { autoHide: false });
        
        // Redirigir según el rol del usuario
        setTimeout(() => {
          // Si el usuario es admin, ir al dashboard de admin
          // Si es usuario regular, ir al dashboard de usuario
          if (data.user && data.user.isAdmin) {
            window.location.href = 'dashboard.html';
          } else {
            window.location.href = 'user-dashboard.html';
          }
        }, 1500);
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
      submitBtn.textContent = 'Crear Cuenta';
    }
  });

  // ========================================
  // MANEJO DE ERRORES DEL SERVIDOR
  // ========================================

  function handleServerError(status, data) {
    switch (status) {
      case 400:
        // Errores de validación
        if (data.errors && Array.isArray(data.errors)) {
          data.errors.forEach(error => {
            const field = document.getElementById(error.field);
            if (field) {
              feedbackManager.showFieldFeedback(field, {
                valid: false,
                errors: [error.message]
              });
            }
          });
          feedbackManager.showGlobalError('Por favor, corrige los errores indicados', 'error');
        } else {
          feedbackManager.showGlobalError(data.message || 'Datos inválidos', 'error');
        }
        break;

      case 409:
        // Email duplicado
        feedbackManager.showFieldFeedback(emailInput, {
          valid: false,
          errors: ['Este correo ya está registrado']
        });
        feedbackManager.showGlobalError(
          'Este correo ya está registrado. <a href="login.html">¿Quieres iniciar sesión?</a>',
          'error',
          { autoHide: false }
        );
        emailInput.focus();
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

  // Enter en el último campo envía el formulario
  confirmPasswordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !submitBtn.disabled) {
      form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    }
  });
});
