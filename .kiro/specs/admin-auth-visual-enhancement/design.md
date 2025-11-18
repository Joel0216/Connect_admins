# Design Document

## Overview

Este documento describe el diseño técnico para mejorar el sistema de autenticación de administradores de JamConnect. La solución incluye una interfaz visual moderna con validaciones en tiempo real, feedback visual claro, y documentación completa de todas las restricciones de campos basadas en el esquema de base de datos MySQL.

### Objetivos del Diseño

1. Crear una experiencia de usuario moderna y profesional para registro y login de administradores
2. Implementar validaciones frontend robustas que reflejen las restricciones de la base de datos
3. Proporcionar feedback visual inmediato y claro sobre el estado de validación
4. Documentar todas las reglas de validación de forma visible para los usuarios
5. Manejar errores de forma elegante con mensajes específicos y accionables
6. Garantizar accesibilidad web (WCAG 2.1 AA)

### Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3 (con variables CSS), JavaScript ES6+
- **Framework CSS**: Bootstrap 5.3.2 (ya existente en el proyecto)
- **Backend**: Node.js con Express 5.1.0
- **Base de Datos**: MySQL con mysql2
- **Autenticación**: JWT (jsonwebtoken 9.0.2) + bcrypt 6.0.0
- **Iconos**: Bootstrap Icons

## Architecture

### Arquitectura General

```
┌─────────────────────────────────────────────────────────────┐
│                    Cliente (Navegador)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  register.   │  │   login.     │  │  Validation  │      │
│  │    html      │  │    html      │  │   Library    │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│         │                 │                   │              │
│         └─────────────────┴───────────────────┘              │
│                           │                                  │
└───────────────────────────┼──────────────────────────────────┘
                            │ HTTP/JSON
┌───────────────────────────┼──────────────────────────────────┐
│                    Servidor Express                          │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Routes Layer                             │   │
│  │  /api/auth/register  │  /api/auth/login              │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Middleware Layer                            │   │
│  │  - Validation Middleware                              │   │
│  │  - Error Handler Middleware                           │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          Controller Layer                             │   │
│  │  authController.js                                    │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            Model Layer                                │   │
│  │  Usuario.js                                           │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
└───────────────────────────┼──────────────────────────────────┘
                            │
┌───────────────────────────┼──────────────────────────────────┐
│                    Base de Datos MySQL                       │
│                    Tabla: Usuarios                           │
└──────────────────────────────────────────────────────────────┘
```


### Flujo de Datos

#### Flujo de Registro

```mermaid
sequenceDiagram
    participant U as Usuario
    participant F as Frontend (register.html)
    participant V as Validator.js
    participant API as API /auth/register
    participant M as Middleware
    participant C as authController
    participant DB as Base de Datos

    U->>F: Ingresa datos en formulario
    F->>V: Valida campo en tiempo real
    V-->>F: Muestra feedback visual
    U->>F: Envía formulario
    F->>V: Valida todos los campos
    alt Validación fallida
        V-->>F: Muestra errores
        F-->>U: Muestra mensajes de error
    else Validación exitosa
        F->>API: POST /api/auth/register
        API->>M: Valida datos (servidor)
        alt Validación servidor fallida
            M-->>API: Error 400
            API-->>F: Respuesta error
            F-->>U: Muestra mensaje error
        else Validación exitosa
            M->>C: Procesa registro
            C->>DB: Verifica email único
            alt Email duplicado
                DB-->>C: Email existe
                C-->>API: Error 409
                API-->>F: Email duplicado
                F-->>U: Muestra error
            else Email único
                C->>C: Hash contraseña (bcrypt)
                C->>DB: INSERT usuario
                DB-->>C: Usuario creado
                C->>C: Genera JWT token
                C-->>API: Token + éxito
                API-->>F: Respuesta exitosa
                F-->>U: Mensaje éxito + redirección
            end
        end
    end
```

#### Flujo de Login

```mermaid
sequenceDiagram
    participant U as Usuario
    participant F as Frontend (login.html)
    participant V as Validator.js
    participant API as API /auth/login
    participant C as authController
    participant DB as Base de Datos

    U->>F: Ingresa credenciales
    F->>V: Valida formato
    V-->>F: Feedback visual
    U->>F: Envía formulario
    F->>API: POST /api/auth/login
    API->>C: Procesa login
    C->>DB: Busca usuario por email
    alt Usuario no existe
        DB-->>C: No encontrado
        C-->>API: Error 401
        API-->>F: Credenciales inválidas
        F-->>U: Muestra error genérico
    else Usuario existe
        DB-->>C: Datos usuario
        C->>C: Compara contraseña (bcrypt)
        alt Contraseña incorrecta
            C-->>API: Error 401
            API-->>F: Credenciales inválidas
            F-->>U: Muestra error genérico
        else Contraseña correcta
            C->>C: Genera JWT token
            C->>DB: Actualiza fecha_ultimo_acceso
            C-->>API: Token + éxito
            API-->>F: Respuesta exitosa
            F->>F: Guarda token en localStorage
            F-->>U: Redirección a dashboard
        end
    end
```


## Components and Interfaces

### Frontend Components

#### 1. Página de Registro (register.html)

**Estructura HTML:**
```html
<div class="auth-container">
  <div class="auth-card">
    <div class="auth-header">
      <img src="logo.svg" alt="JamConnect Logo">
      <h1>Registro de Administrador</h1>
      <p>Crea tu cuenta de administrador</p>
    </div>
    
    <form id="registerForm" class="auth-form">
      <!-- Campo Email -->
      <div class="form-group">
        <label for="email">
          Correo Electrónico
          <span class="info-icon" data-tooltip="...">ℹ️</span>
        </label>
        <input type="email" id="email" name="email">
        <div class="validation-feedback"></div>
        <div class="char-counter">0 / 255</div>
      </div>
      
      <!-- Campo Nombre Completo -->
      <div class="form-group">
        <label for="fullName">
          Nombre Completo
          <span class="info-icon" data-tooltip="...">ℹ️</span>
        </label>
        <input type="text" id="fullName" name="fullName">
        <div class="validation-feedback"></div>
        <div class="char-counter">0 / 255</div>
      </div>
      
      <!-- Campo Contraseña -->
      <div class="form-group">
        <label for="password">
          Contraseña
          <span class="info-icon" data-tooltip="...">ℹ️</span>
        </label>
        <div class="password-input-wrapper">
          <input type="password" id="password" name="password">
          <button type="button" class="toggle-password">👁️</button>
        </div>
        <div class="password-strength">
          <div class="strength-bar"></div>
          <span class="strength-text">Débil</span>
        </div>
        <div class="validation-feedback"></div>
      </div>
      
      <!-- Campo Confirmar Contraseña -->
      <div class="form-group">
        <label for="confirmPassword">Confirmar Contraseña</label>
        <div class="password-input-wrapper">
          <input type="password" id="confirmPassword" name="confirmPassword">
          <button type="button" class="toggle-password">👁️</button>
        </div>
        <div class="validation-feedback"></div>
      </div>
      
      <!-- Botón Submit -->
      <button type="submit" id="submitBtn" class="btn-primary" disabled>
        Crear Cuenta
      </button>
      
      <!-- Mensajes de Error Global -->
      <div id="globalError" class="alert alert-error hidden"></div>
      
      <!-- Link a Login -->
      <div class="auth-footer">
        <p>¿Ya tienes cuenta? <a href="login.html">Inicia sesión</a></p>
      </div>
    </form>
  </div>
</div>
```

**Características:**
- Diseño centrado y responsivo
- Validación en tiempo real con feedback visual
- Tooltips informativos con reglas de validación
- Indicador de fortaleza de contraseña
- Contador de caracteres para campos con límite
- Botón de mostrar/ocultar contraseña
- Mensajes de error específicos por campo
- Mensaje de error global para errores del servidor


#### 2. Página de Login (login.html - Mejorada)

**Estructura HTML:**
```html
<div class="auth-container">
  <div class="auth-card">
    <div class="auth-header">
      <img src="logo.svg" alt="JamConnect Logo">
      <h1>Acceso de Administrador</h1>
      <p>Ingresa a tu cuenta</p>
    </div>
    
    <form id="loginForm" class="auth-form">
      <!-- Campo Email -->
      <div class="form-group">
        <label for="email">Correo Electrónico</label>
        <input type="email" id="email" name="email" autocomplete="email">
        <div class="validation-feedback"></div>
      </div>
      
      <!-- Campo Contraseña -->
      <div class="form-group">
        <label for="password">Contraseña</label>
        <div class="password-input-wrapper">
          <input type="password" id="password" name="password" autocomplete="current-password">
          <button type="button" class="toggle-password">👁️</button>
        </div>
        <div class="validation-feedback"></div>
      </div>
      
      <!-- Link Recuperar Contraseña -->
      <div class="form-options">
        <a href="#" class="forgot-password">¿Olvidaste tu contraseña?</a>
      </div>
      
      <!-- Botón Submit -->
      <button type="submit" id="submitBtn" class="btn-primary">
        Iniciar Sesión
      </button>
      
      <!-- Mensajes de Error -->
      <div id="globalError" class="alert alert-error hidden"></div>
      
      <!-- Link a Registro -->
      <div class="auth-footer">
        <p>¿No tienes cuenta? <a href="register.html">Regístrate</a></p>
      </div>
    </form>
  </div>
</div>
```

#### 3. Biblioteca de Validación (validator.js)

**Clase Principal:**
```javascript
class FieldValidator {
  constructor(fieldConfig) {
    this.field = fieldConfig.field;
    this.rules = fieldConfig.rules;
    this.feedbackElement = fieldConfig.feedbackElement;
  }
  
  validate(value) {
    // Retorna { valid: boolean, errors: string[] }
  }
  
  showFeedback(result) {
    // Muestra feedback visual
  }
}
```

**Reglas de Validación Disponibles:**
- `required`: Campo obligatorio
- `email`: Formato email RFC 5322
- `minLength`: Longitud mínima
- `maxLength`: Longitud máxima (basado en VARCHAR de DB)
- `pattern`: Expresión regular personalizada
- `match`: Debe coincidir con otro campo
- `strength`: Validación de fortaleza de contraseña
- `custom`: Función de validación personalizada

**Validadores Específicos:**

```javascript
const EmailValidator = {
  pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  maxLength: 255, // VARCHAR(255) en DB
  
  validate(email) {
    const errors = [];
    
    if (!email) {
      errors.push('El correo electrónico es obligatorio');
    } else {
      if (email.length > this.maxLength) {
        errors.push(`Máximo ${this.maxLength} caracteres`);
      }
      if (!this.pattern.test(email)) {
        errors.push('Formato de correo inválido');
      }
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
};

const PasswordValidator = {
  minLength: 8,
  maxLength: 255, // VARCHAR(255) en DB
  
  patterns: {
    uppercase: /[A-Z]/,
    lowercase: /[a-z]/,
    number: /[0-9]/,
    special: /[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/
  },
  
  validate(password) {
    const errors = [];
    
    if (!password) {
      errors.push('La contraseña es obligatoria');
    } else {
      if (password.length < this.minLength) {
        errors.push(`Mínimo ${this.minLength} caracteres`);
      }
      if (password.length > this.maxLength) {
        errors.push(`Máximo ${this.maxLength} caracteres`);
      }
      if (!this.patterns.uppercase.test(password)) {
        errors.push('Debe contener al menos una mayúscula');
      }
      if (!this.patterns.lowercase.test(password)) {
        errors.push('Debe contener al menos una minúscula');
      }
      if (!this.patterns.number.test(password)) {
        errors.push('Debe contener al menos un número');
      }
      if (!this.patterns.special.test(password)) {
        errors.push('Debe contener al menos un carácter especial');
      }
    }
    
    return {
      valid: errors.length === 0,
      errors,
      strength: this.calculateStrength(password)
    };
  },
  
  calculateStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (this.patterns.uppercase.test(password)) strength++;
    if (this.patterns.lowercase.test(password)) strength++;
    if (this.patterns.number.test(password)) strength++;
    if (this.patterns.special.test(password)) strength++;
    
    if (strength <= 2) return 'weak';
    if (strength <= 4) return 'medium';
    return 'strong';
  }
};

const FullNameValidator = {
  minLength: 3,
  maxLength: 255, // VARCHAR(255) en DB
  pattern: /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s']+$/,
  
  validate(name) {
    const errors = [];
    
    if (!name) {
      errors.push('El nombre completo es obligatorio');
    } else {
      const trimmedName = name.trim();
      
      if (trimmedName.length < this.minLength) {
        errors.push(`Mínimo ${this.minLength} caracteres`);
      }
      if (trimmedName.length > this.maxLength) {
        errors.push(`Máximo ${this.maxLength} caracteres`);
      }
      if (!this.pattern.test(trimmedName)) {
        errors.push('Solo se permiten letras, espacios, acentos y apóstrofes');
      }
    }
    
    return {
      valid: errors.length === 0,
      errors
    };
  }
};
```


#### 4. Componente de Feedback Visual (feedback.js)

**Funcionalidades:**
```javascript
class FeedbackManager {
  // Muestra feedback de validación en tiempo real
  showFieldFeedback(fieldElement, result) {
    const feedbackDiv = fieldElement.nextElementSibling;
    
    if (result.valid) {
      fieldElement.classList.remove('invalid');
      fieldElement.classList.add('valid');
      feedbackDiv.innerHTML = '<span class="success">✓ Válido</span>';
      feedbackDiv.className = 'validation-feedback success';
    } else {
      fieldElement.classList.remove('valid');
      fieldElement.classList.add('invalid');
      feedbackDiv.innerHTML = result.errors.map(err => 
        `<span class="error">✗ ${err}</span>`
      ).join('');
      feedbackDiv.className = 'validation-feedback error';
    }
  }
  
  // Muestra indicador de fortaleza de contraseña
  showPasswordStrength(strength) {
    const strengthBar = document.querySelector('.strength-bar');
    const strengthText = document.querySelector('.strength-text');
    
    strengthBar.className = `strength-bar ${strength}`;
    
    const labels = {
      weak: 'Débil',
      medium: 'Media',
      strong: 'Fuerte'
    };
    
    strengthText.textContent = labels[strength];
  }
  
  // Actualiza contador de caracteres
  updateCharCounter(fieldElement, maxLength) {
    const counter = fieldElement.parentElement.querySelector('.char-counter');
    const currentLength = fieldElement.value.length;
    counter.textContent = `${currentLength} / ${maxLength}`;
    
    if (currentLength > maxLength * 0.9) {
      counter.classList.add('warning');
    } else {
      counter.classList.remove('warning');
    }
  }
  
  // Muestra mensaje de error global
  showGlobalError(message, type = 'error') {
    const errorDiv = document.getElementById('globalError');
    errorDiv.textContent = message;
    errorDiv.className = `alert alert-${type}`;
    errorDiv.classList.remove('hidden');
    
    // Auto-ocultar después de 5 segundos
    setTimeout(() => {
      errorDiv.classList.add('hidden');
    }, 5000);
  }
  
  // Muestra mensaje de éxito
  showSuccess(message) {
    this.showGlobalError(message, 'success');
  }
}
```

#### 5. Componente de Tooltips (tooltips.js)

**Configuración de Tooltips:**
```javascript
const ValidationTooltips = {
  email: {
    title: 'Correo Electrónico',
    rules: [
      'Formato válido: usuario@dominio.com',
      'Máximo 255 caracteres',
      'Debe ser único (no registrado previamente)'
    ]
  },
  
  password: {
    title: 'Contraseña',
    rules: [
      'Mínimo 8 caracteres',
      'Al menos una letra mayúscula (A-Z)',
      'Al menos una letra minúscula (a-z)',
      'Al menos un número (0-9)',
      'Al menos un carácter especial (!@#$%^&*...)',
      'Máximo 255 caracteres'
    ]
  },
  
  fullName: {
    title: 'Nombre Completo',
    rules: [
      'Mínimo 3 caracteres',
      'Máximo 255 caracteres',
      'Solo letras, espacios, acentos y apóstrofes',
      'No se permiten números ni símbolos especiales'
    ]
  }
};

class TooltipManager {
  init() {
    document.querySelectorAll('.info-icon').forEach(icon => {
      icon.addEventListener('mouseenter', (e) => this.show(e));
      icon.addEventListener('mouseleave', () => this.hide());
      icon.addEventListener('click', (e) => this.toggle(e));
    });
  }
  
  show(event) {
    const fieldName = event.target.dataset.field;
    const config = ValidationTooltips[fieldName];
    
    const tooltip = document.createElement('div');
    tooltip.className = 'validation-tooltip';
    tooltip.innerHTML = `
      <h4>${config.title}</h4>
      <ul>
        ${config.rules.map(rule => `<li>${rule}</li>`).join('')}
      </ul>
    `;
    
    document.body.appendChild(tooltip);
    this.position(tooltip, event.target);
  }
  
  hide() {
    const tooltip = document.querySelector('.validation-tooltip');
    if (tooltip) tooltip.remove();
  }
  
  position(tooltip, anchor) {
    const rect = anchor.getBoundingClientRect();
    tooltip.style.top = `${rect.bottom + 10}px`;
    tooltip.style.left = `${rect.left}px`;
  }
}
```


### Backend Components

#### 1. Middleware de Validación (validationMiddleware.js)

**Propósito:** Validar datos en el servidor antes de procesarlos

```javascript
const { body, validationResult } = require('express-validator');

const registerValidation = [
  body('email')
    .trim()
    .toLowerCase()
    .notEmpty().withMessage('El correo electrónico es obligatorio')
    .isEmail().withMessage('Formato de correo inválido')
    .isLength({ max: 255 }).withMessage('Máximo 255 caracteres'),
  
  body('password')
    .notEmpty().withMessage('La contraseña es obligatoria')
    .isLength({ min: 8, max: 255 }).withMessage('Debe tener entre 8 y 255 caracteres')
    .matches(/[A-Z]/).withMessage('Debe contener al menos una mayúscula')
    .matches(/[a-z]/).withMessage('Debe contener al menos una minúscula')
    .matches(/[0-9]/).withMessage('Debe contener al menos un número')
    .matches(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/).withMessage('Debe contener al menos un carácter especial'),
  
  body('fullName')
    .trim()
    .notEmpty().withMessage('El nombre completo es obligatorio')
    .isLength({ min: 3, max: 255 }).withMessage('Debe tener entre 3 y 255 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s']+$/).withMessage('Solo se permiten letras, espacios, acentos y apóstrofes'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(err => ({
          field: err.param,
          message: err.msg
        }))
      });
    }
    next();
  }
];

const loginValidation = [
  body('email')
    .trim()
    .toLowerCase()
    .notEmpty().withMessage('El correo electrónico es obligatorio')
    .isEmail().withMessage('Formato de correo inválido'),
  
  body('password')
    .notEmpty().withMessage('La contraseña es obligatoria'),
  
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array().map(err => ({
          field: err.param,
          message: err.msg
        }))
      });
    }
    next();
  }
];

module.exports = {
  registerValidation,
  loginValidation
};
```

#### 2. Controlador de Autenticación Mejorado (authController.js)

**Funciones Principales:**

```javascript
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');

// Registro de nuevo administrador
exports.register = async (req, res) => {
  try {
    const { email, password, fullName } = req.body;
    
    // Verificar si el email ya existe
    const existingUser = await Usuario.findByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    }
    
    // Hash de la contraseña
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Crear usuario
    const userId = await Usuario.create({
      email: email.toLowerCase(),
      password: hashedPassword,
      name: fullName.trim()
    });
    
    // Generar token JWT
    const token = jwt.sign(
      { id: userId, isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.status(201).json({
      success: true,
      message: 'Cuenta creada exitosamente',
      token,
      user: {
        id: userId,
        email: email.toLowerCase(),
        name: fullName.trim()
      }
    });
    
  } catch (error) {
    console.error('Error en registro:', error);
    res.status(500).json({
      success: false,
      message: 'Error del servidor al crear la cuenta'
    });
  }
};

// Login mejorado
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Buscar usuario
    const user = await Usuario.findByEmail(email.toLowerCase());
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }
    
    // Verificar contraseña
    const isPasswordValid = await bcrypt.compare(password, user.contraseña);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Credenciales inválidas'
      });
    }
    
    // Actualizar fecha de último acceso
    await Usuario.updateLastAccess(user.id_usuario);
    
    // Generar token JWT
    const token = jwt.sign(
      { id: user.id_usuario, isAdmin: true },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      success: true,
      message: 'Login exitoso',
      token,
      user: {
        id: user.id_usuario,
        email: user.correo_electronico,
        name: user.nombre_completo
      }
    });
    
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({
      success: false,
      message: 'Error del servidor al iniciar sesión'
    });
  }
};
```

#### 3. Modelo Usuario Extendido (Usuario.js)

**Métodos Adicionales:**

```javascript
// Agregar al modelo existente

Usuario.updateLastAccess = async (id) => {
  const [result] = await db.execute(
    'UPDATE Usuarios SET fecha_ultimo_acceso = NOW() WHERE id_usuario = ?',
    [id]
  );
  return result.affectedRows;
};

Usuario.checkEmailExists = async (email) => {
  const [rows] = await db.execute(
    'SELECT COUNT(*) as count FROM Usuarios WHERE correo_electronico = ?',
    [email.toLowerCase()]
  );
  return rows[0].count > 0;
};
```


## Data Models

### Tabla Usuarios (Existente en DB)

```sql
CREATE TABLE Usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    correo_electronico VARCHAR(255) UNIQUE NOT NULL,
    contraseña VARCHAR(255) NOT NULL,
    nombre_completo VARCHAR(255) NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_ultimo_acceso DATETIME,
    estado_cuenta ENUM('activo', 'suspendido', 'eliminado') DEFAULT 'activo'
);
```

### Mapeo de Validaciones Frontend-Backend-Database

| Campo | Frontend | Backend | Database | Notas |
|-------|----------|---------|----------|-------|
| **correo_electronico** | | | | |
| - Tipo | email input | String | VARCHAR(255) | |
| - Requerido | Sí | Sí | NOT NULL | |
| - Formato | RFC 5322 regex | express-validator isEmail() | - | |
| - Longitud mín | - | - | - | |
| - Longitud máx | 255 | 255 | 255 | |
| - Único | Verificación async | Verificación en DB | UNIQUE | |
| - Transformación | toLowerCase() | toLowerCase() | - | |
| **contraseña** | | | | |
| - Tipo | password input | String | VARCHAR(255) | Almacenada como hash bcrypt |
| - Requerido | Sí | Sí | NOT NULL | |
| - Longitud mín | 8 | 8 | - | |
| - Longitud máx | 255 | 255 | 255 | Hash bcrypt ~60 chars |
| - Mayúscula | Sí (regex) | Sí (regex) | - | |
| - Minúscula | Sí (regex) | Sí (regex) | - | |
| - Número | Sí (regex) | Sí (regex) | - | |
| - Especial | Sí (regex) | Sí (regex) | - | |
| **nombre_completo** | | | | |
| - Tipo | text input | String | VARCHAR(255) | |
| - Requerido | Sí | Sí | NOT NULL | |
| - Longitud mín | 3 | 3 | - | |
| - Longitud máx | 255 | 255 | 255 | |
| - Caracteres | Letras, espacios, acentos, apóstrofes | Regex validación | - | |
| - Transformación | trim() | trim() | - | |
| **fecha_registro** | | | | |
| - Tipo | - | - | DATETIME | Auto-generado |
| - Default | - | - | CURRENT_TIMESTAMP | |
| **fecha_ultimo_acceso** | | | | |
| - Tipo | - | Date | DATETIME | Actualizado en login |
| - Default | - | - | NULL | |
| **estado_cuenta** | | | | |
| - Tipo | - | String | ENUM | |
| - Valores | - | - | 'activo', 'suspendido', 'eliminado' | |
| - Default | - | - | 'activo' | |

### Objeto de Respuesta API

#### Registro Exitoso (201)
```json
{
  "success": true,
  "message": "Cuenta creada exitosamente",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 123,
    "email": "admin@example.com",
    "name": "Juan Pérez"
  }
}
```

#### Login Exitoso (200)
```json
{
  "success": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 123,
    "email": "admin@example.com",
    "name": "Juan Pérez"
  }
}
```

#### Error de Validación (400)
```json
{
  "success": false,
  "errors": [
    {
      "field": "email",
      "message": "Formato de correo inválido"
    },
    {
      "field": "password",
      "message": "Debe contener al menos una mayúscula"
    }
  ]
}
```

#### Email Duplicado (409)
```json
{
  "success": false,
  "message": "El correo electrónico ya está registrado"
}
```

#### Credenciales Inválidas (401)
```json
{
  "success": false,
  "message": "Credenciales inválidas"
}
```

#### Error del Servidor (500)
```json
{
  "success": false,
  "message": "Error del servidor al crear la cuenta"
}
```


## Error Handling

### Estrategia de Manejo de Errores

#### 1. Errores de Validación Frontend

**Tipos:**
- Formato inválido (email, caracteres especiales)
- Longitud fuera de rango
- Campos requeridos vacíos
- Contraseñas no coinciden
- Contraseña débil

**Manejo:**
- Validación en tiempo real (evento `input`)
- Feedback visual inmediato (rojo/verde)
- Mensajes específicos por campo
- Deshabilitar botón submit si hay errores
- No enviar request al servidor

**Ejemplo:**
```javascript
// En validator.js
function handleValidationError(field, errors) {
  const feedbackDiv = field.nextElementSibling;
  field.classList.add('invalid');
  field.classList.remove('valid');
  
  feedbackDiv.innerHTML = errors.map(err => 
    `<span class="error-item">✗ ${err}</span>`
  ).join('');
  
  // Deshabilitar submit
  document.getElementById('submitBtn').disabled = true;
}
```

#### 2. Errores de Red

**Tipos:**
- Timeout de conexión
- Servidor no disponible
- Request abortado

**Manejo:**
```javascript
async function submitForm(data) {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000); // 10s timeout
    
    const response = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    return response;
    
  } catch (error) {
    if (error.name === 'AbortError') {
      showError('La conexión tardó demasiado. Por favor, intenta de nuevo.');
    } else {
      showError('No se pudo conectar con el servidor. Verifica tu conexión a internet.');
    }
    
    // Mostrar botón de reintentar
    showRetryButton();
  }
}
```

#### 3. Errores del Servidor

**Códigos HTTP y Manejo:**

| Código | Significado | Mensaje al Usuario | Acción |
|--------|-------------|-------------------|--------|
| 400 | Validación fallida | Mostrar errores específicos por campo | Resaltar campos con error |
| 401 | Credenciales inválidas | "Correo o contraseña incorrectos" | Limpiar campo contraseña |
| 409 | Email duplicado | "Este correo ya está registrado" | Resaltar campo email, sugerir login |
| 500 | Error interno | "Error del servidor. Intenta más tarde" | Mostrar botón reintentar |
| 503 | Servicio no disponible | "Servicio temporalmente no disponible" | Mostrar botón reintentar |

**Implementación:**
```javascript
async function handleServerResponse(response) {
  const data = await response.json();
  
  switch (response.status) {
    case 400:
      // Errores de validación
      data.errors.forEach(error => {
        const field = document.getElementById(error.field);
        showFieldError(field, error.message);
      });
      break;
      
    case 401:
      showGlobalError('Correo o contraseña incorrectos');
      document.getElementById('password').value = '';
      document.getElementById('password').focus();
      break;
      
    case 409:
      showFieldError(
        document.getElementById('email'),
        'Este correo ya está registrado'
      );
      showGlobalError(
        'Este correo ya está registrado. <a href="login.html">¿Quieres iniciar sesión?</a>'
      );
      break;
      
    case 500:
    case 503:
      showGlobalError(
        'Error del servidor. Por favor, intenta de nuevo más tarde.',
        'error',
        { showRetry: true }
      );
      break;
      
    default:
      showGlobalError('Ocurrió un error inesperado');
  }
}
```

#### 4. Errores de Base de Datos

**Manejo en Backend:**
```javascript
try {
  const userId = await Usuario.create(userData);
} catch (error) {
  console.error('Database error:', error);
  
  // Error de clave duplicada (email único)
  if (error.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({
      success: false,
      message: 'El correo electrónico ya está registrado'
    });
  }
  
  // Error de conexión a DB
  if (error.code === 'ECONNREFUSED') {
    return res.status(503).json({
      success: false,
      message: 'Servicio temporalmente no disponible'
    });
  }
  
  // Error genérico
  return res.status(500).json({
    success: false,
    message: 'Error del servidor'
  });
}
```

### Logging de Errores

**Backend:**
```javascript
// Middleware de logging de errores
function errorLogger(err, req, res, next) {
  const errorLog = {
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.url,
    error: {
      message: err.message,
      stack: err.stack,
      code: err.code
    },
    user: req.user ? req.user.id : 'anonymous'
  };
  
  console.error('Error Log:', JSON.stringify(errorLog, null, 2));
  
  // En producción, enviar a servicio de logging
  // logger.error(errorLog);
  
  next(err);
}
```


## Testing Strategy

### 1. Validación Frontend

**Pruebas Unitarias (validator.js):**
```javascript
// Ejemplo de tests con Jest
describe('EmailValidator', () => {
  test('acepta email válido', () => {
    const result = EmailValidator.validate('user@example.com');
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });
  
  test('rechaza email sin @', () => {
    const result = EmailValidator.validate('userexample.com');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Formato de correo inválido');
  });
  
  test('rechaza email mayor a 255 caracteres', () => {
    const longEmail = 'a'.repeat(250) + '@test.com';
    const result = EmailValidator.validate(longEmail);
    expect(result.valid).toBe(false);
  });
});

describe('PasswordValidator', () => {
  test('acepta contraseña fuerte', () => {
    const result = PasswordValidator.validate('MyP@ssw0rd123');
    expect(result.valid).toBe(true);
    expect(result.strength).toBe('strong');
  });
  
  test('rechaza contraseña sin mayúscula', () => {
    const result = PasswordValidator.validate('myp@ssw0rd123');
    expect(result.valid).toBe(false);
    expect(result.errors).toContain('Debe contener al menos una mayúscula');
  });
  
  test('rechaza contraseña menor a 8 caracteres', () => {
    const result = PasswordValidator.validate('Pass1!');
    expect(result.valid).toBe(false);
  });
});

describe('FullNameValidator', () => {
  test('acepta nombre con acentos', () => {
    const result = FullNameValidator.validate('José María García');
    expect(result.valid).toBe(true);
  });
  
  test('rechaza nombre con números', () => {
    const result = FullNameValidator.validate('Juan123');
    expect(result.valid).toBe(false);
  });
});
```

**Pruebas de Integración (UI):**
- Validación en tiempo real funciona correctamente
- Feedback visual se muestra apropiadamente
- Botón submit se habilita/deshabilita según validación
- Tooltips se muestran al hover
- Contador de caracteres actualiza correctamente

### 2. API Backend

**Pruebas de Endpoints:**
```javascript
// Ejemplo con Supertest
describe('POST /api/auth/register', () => {
  test('crea usuario con datos válidos', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'newadmin@test.com',
        password: 'SecureP@ss123',
        fullName: 'Admin Test'
      });
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.token).toBeDefined();
  });
  
  test('rechaza email duplicado', async () => {
    // Crear usuario primero
    await Usuario.create({
      email: 'existing@test.com',
      password: 'hash',
      name: 'Existing'
    });
    
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'existing@test.com',
        password: 'SecureP@ss123',
        fullName: 'New User'
      });
    
    expect(response.status).toBe(409);
    expect(response.body.message).toContain('ya está registrado');
  });
  
  test('rechaza contraseña débil', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'test@test.com',
        password: 'weak',
        fullName: 'Test User'
      });
    
    expect(response.status).toBe(400);
    expect(response.body.errors).toBeDefined();
  });
});

describe('POST /api/auth/login', () => {
  test('login exitoso con credenciales válidas', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@test.com',
        password: 'CorrectP@ss123'
      });
    
    expect(response.status).toBe(200);
    expect(response.body.token).toBeDefined();
  });
  
  test('rechaza credenciales incorrectas', async () => {
    const response = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'admin@test.com',
        password: 'WrongPassword'
      });
    
    expect(response.status).toBe(401);
  });
});
```

### 3. Pruebas de Seguridad

**Verificaciones:**
- Contraseñas se almacenan hasheadas (bcrypt)
- Tokens JWT tienen expiración
- No se exponen detalles sensibles en errores
- Protección contra SQL injection (prepared statements)
- Rate limiting en endpoints de auth
- HTTPS en producción

### 4. Pruebas de Accesibilidad

**Checklist:**
- [ ] Navegación completa con teclado
- [ ] Atributos ARIA correctos
- [ ] Contraste de color cumple WCAG 2.1 AA
- [ ] Errores anunciados a lectores de pantalla
- [ ] Focus visible en elementos interactivos
- [ ] Labels asociados a inputs

### 5. Pruebas de Responsividad

**Dispositivos a probar:**
- Desktop (1920x1080, 1366x768)
- Tablet (768x1024)
- Mobile (375x667, 414x896)

**Verificaciones:**
- Formulario se adapta correctamente
- Tooltips no se salen de pantalla
- Botones son fáciles de tocar en móvil
- Texto es legible en todas las resoluciones


## Visual Design Specifications

### Color Palette

```css
:root {
  /* Colores principales (existentes) */
  --primary-color: #009688;        /* Teal - Color principal */
  --primary-dark: #00796b;         /* Teal oscuro - Hover states */
  --primary-light: #e8f4f3;        /* Teal claro - Backgrounds */
  
  /* Colores de estado */
  --success-color: #4caf50;        /* Verde - Validación exitosa */
  --error-color: #f44336;          /* Rojo - Errores */
  --warning-color: #ff9800;        /* Naranja - Advertencias */
  --info-color: #2196f3;           /* Azul - Información */
  
  /* Colores de texto */
  --text-primary: #263238;         /* Texto principal */
  --text-secondary: #607d8b;       /* Texto secundario */
  --text-disabled: #b0bec5;        /* Texto deshabilitado */
  
  /* Colores de fondo */
  --bg-primary: #ffffff;           /* Fondo principal */
  --bg-secondary: #f8f9fa;         /* Fondo secundario */
  --bg-overlay: rgba(0, 0, 0, 0.5); /* Overlay para modals */
  
  /* Bordes */
  --border-color: #eceff1;         /* Bordes normales */
  --border-focus: #009688;         /* Bordes en focus */
  --border-error: #f44336;         /* Bordes con error */
  
  /* Sombras */
  --shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 8px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.15);
  
  /* Fortaleza de contraseña */
  --strength-weak: #f44336;        /* Rojo */
  --strength-medium: #ff9800;      /* Naranja */
  --strength-strong: #4caf50;      /* Verde */
}
```

### Typography

```css
:root {
  /* Fuentes */
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  
  /* Tamaños */
  --font-size-xs: 0.75rem;    /* 12px */
  --font-size-sm: 0.875rem;   /* 14px */
  --font-size-base: 1rem;     /* 16px */
  --font-size-lg: 1.125rem;   /* 18px */
  --font-size-xl: 1.5rem;     /* 24px */
  --font-size-2xl: 2rem;      /* 32px */
  
  /* Pesos */
  --font-weight-normal: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;
  
  /* Alturas de línea */
  --line-height-tight: 1.25;
  --line-height-normal: 1.5;
  --line-height-relaxed: 1.75;
}
```

### Spacing System

```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.5rem;    /* 24px */
  --space-6: 2rem;      /* 32px */
  --space-8: 3rem;      /* 48px */
  --space-10: 4rem;     /* 64px */
}
```

### Component Styles

#### Auth Container
```css
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--primary-light) 0%, var(--bg-secondary) 100%);
  padding: var(--space-4);
}

.auth-card {
  background: var(--bg-primary);
  border-radius: 1rem;
  box-shadow: var(--shadow-lg);
  max-width: 480px;
  width: 100%;
  overflow: hidden;
  animation: slideUp 0.3s ease-out;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

#### Auth Header
```css
.auth-header {
  text-align: center;
  padding: var(--space-8) var(--space-6) var(--space-6);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  color: white;
}

.auth-header img {
  width: 80px;
  height: 80px;
  margin-bottom: var(--space-4);
}

.auth-header h1 {
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  margin-bottom: var(--space-2);
}

.auth-header p {
  font-size: var(--font-size-base);
  opacity: 0.9;
}
```

#### Form Group
```css
.form-group {
  margin-bottom: var(--space-5);
  position: relative;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: var(--space-2);
  font-size: var(--font-size-sm);
}

.form-group input {
  width: 100%;
  padding: var(--space-3) var(--space-4);
  border: 2px solid var(--border-color);
  border-radius: 0.5rem;
  font-size: var(--font-size-base);
  transition: all 0.2s ease;
  background: var(--bg-primary);
}

.form-group input:focus {
  outline: none;
  border-color: var(--border-focus);
  box-shadow: 0 0 0 3px rgba(0, 150, 136, 0.1);
}

.form-group input.valid {
  border-color: var(--success-color);
  background: rgba(76, 175, 80, 0.05);
}

.form-group input.invalid {
  border-color: var(--error-color);
  background: rgba(244, 67, 54, 0.05);
}
```

#### Validation Feedback
```css
.validation-feedback {
  margin-top: var(--space-2);
  font-size: var(--font-size-sm);
  min-height: 20px;
}

.validation-feedback.success {
  color: var(--success-color);
}

.validation-feedback.error {
  color: var(--error-color);
}

.validation-feedback .error-item {
  display: block;
  margin-bottom: var(--space-1);
}

.validation-feedback .error-item::before {
  content: '✗ ';
  margin-right: var(--space-1);
}

.validation-feedback.success::before {
  content: '✓ ';
  margin-right: var(--space-1);
}
```

#### Character Counter
```css
.char-counter {
  position: absolute;
  right: var(--space-4);
  bottom: -22px;
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  transition: color 0.2s ease;
}

.char-counter.warning {
  color: var(--warning-color);
  font-weight: var(--font-weight-semibold);
}
```

#### Password Strength Indicator
```css
.password-strength {
  margin-top: var(--space-2);
  display: flex;
  align-items: center;
  gap: var(--space-3);
}

.strength-bar {
  flex: 1;
  height: 4px;
  background: var(--border-color);
  border-radius: 2px;
  position: relative;
  overflow: hidden;
}

.strength-bar::after {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  transition: all 0.3s ease;
}

.strength-bar.weak::after {
  width: 33%;
  background: var(--strength-weak);
}

.strength-bar.medium::after {
  width: 66%;
  background: var(--strength-medium);
}

.strength-bar.strong::after {
  width: 100%;
  background: var(--strength-strong);
}

.strength-text {
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
  min-width: 60px;
}

.strength-bar.weak + .strength-text {
  color: var(--strength-weak);
}

.strength-bar.medium + .strength-text {
  color: var(--strength-medium);
}

.strength-bar.strong + .strength-text {
  color: var(--strength-strong);
}
```

#### Password Toggle Button
```css
.password-input-wrapper {
  position: relative;
}

.password-input-wrapper input {
  padding-right: var(--space-10);
}

.toggle-password {
  position: absolute;
  right: var(--space-3);
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  font-size: var(--font-size-lg);
  opacity: 0.6;
  transition: opacity 0.2s ease;
  padding: var(--space-2);
}

.toggle-password:hover {
  opacity: 1;
}
```

#### Info Icon & Tooltip
```css
.info-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: var(--info-color);
  color: white;
  font-size: var(--font-size-xs);
  cursor: help;
  transition: transform 0.2s ease;
}

.info-icon:hover {
  transform: scale(1.1);
}

.validation-tooltip {
  position: absolute;
  background: var(--text-primary);
  color: white;
  padding: var(--space-4);
  border-radius: 0.5rem;
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  max-width: 300px;
  animation: fadeIn 0.2s ease;
}

.validation-tooltip h4 {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-semibold);
  margin-bottom: var(--space-2);
}

.validation-tooltip ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.validation-tooltip li {
  font-size: var(--font-size-xs);
  padding: var(--space-1) 0;
  padding-left: var(--space-4);
  position: relative;
}

.validation-tooltip li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: var(--primary-color);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
```

#### Submit Button
```css
.btn-primary {
  width: 100%;
  padding: var(--space-4);
  background: linear-gradient(135deg, var(--primary-color) 0%, var(--primary-dark) 100%);
  color: white;
  border: none;
  border-radius: 0.5rem;
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: var(--space-4);
}

.btn-primary:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 150, 136, 0.3);
}

.btn-primary:active:not(:disabled) {
  transform: translateY(0);
}

.btn-primary:disabled {
  background: var(--text-disabled);
  cursor: not-allowed;
  opacity: 0.6;
}
```

#### Alert Messages
```css
.alert {
  padding: var(--space-4);
  border-radius: 0.5rem;
  margin-top: var(--space-4);
  font-size: var(--font-size-sm);
  animation: slideDown 0.3s ease;
}

.alert.alert-error {
  background: rgba(244, 67, 54, 0.1);
  border: 1px solid var(--error-color);
  color: var(--error-color);
}

.alert.alert-success {
  background: rgba(76, 175, 80, 0.1);
  border: 1px solid var(--success-color);
  color: var(--success-color);
}

.alert.hidden {
  display: none;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
```

#### Auth Footer
```css
.auth-footer {
  text-align: center;
  padding: var(--space-4);
  border-top: 1px solid var(--border-color);
  margin-top: var(--space-6);
}

.auth-footer p {
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  margin: 0;
}

.auth-footer a {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: var(--font-weight-semibold);
  transition: color 0.2s ease;
}

.auth-footer a:hover {
  color: var(--primary-dark);
  text-decoration: underline;
}
```

### Responsive Design

```css
/* Tablet */
@media (max-width: 768px) {
  .auth-card {
    max-width: 100%;
    margin: var(--space-4);
  }
  
  .auth-header {
    padding: var(--space-6) var(--space-4) var(--space-4);
  }
  
  .auth-header h1 {
    font-size: var(--font-size-xl);
  }
}

/* Mobile */
@media (max-width: 480px) {
  .auth-container {
    padding: var(--space-2);
  }
  
  .auth-card {
    margin: 0;
  }
  
  .auth-header img {
    width: 60px;
    height: 60px;
  }
  
  .form-group input {
    font-size: 16px; /* Previene zoom en iOS */
  }
  
  .validation-tooltip {
    max-width: calc(100vw - 40px);
  }
}
```

### Accessibility Enhancements

```css
/* Focus visible para navegación con teclado */
*:focus-visible {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}

/* Alto contraste para lectores de pantalla */
@media (prefers-contrast: high) {
  :root {
    --border-color: #000000;
    --text-secondary: #000000;
  }
}

/* Reducir movimiento para usuarios sensibles */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```


## Security Considerations

### 1. Password Security

**Hashing:**
- Usar bcrypt con salt rounds = 10
- Nunca almacenar contraseñas en texto plano
- Nunca enviar contraseñas en logs

```javascript
const bcrypt = require('bcrypt');
const SALT_ROUNDS = 10;

async function hashPassword(password) {
  return await bcrypt.hash(password, SALT_ROUNDS);
}

async function verifyPassword(password, hash) {
  return await bcrypt.compare(password, hash);
}
```

**Validación de Fortaleza:**
- Mínimo 8 caracteres
- Combinación de mayúsculas, minúsculas, números y símbolos
- Prevenir contraseñas comunes (opcional: usar lista de contraseñas débiles)

### 2. JWT Token Security

**Configuración:**
```javascript
const jwt = require('jsonwebtoken');

// Generar token
function generateToken(userId, isAdmin) {
  return jwt.sign(
    { 
      id: userId, 
      isAdmin: isAdmin,
      iat: Math.floor(Date.now() / 1000)
    },
    process.env.JWT_SECRET,
    { 
      expiresIn: '24h',
      issuer: 'jamconnect-api',
      audience: 'jamconnect-admin'
    }
  );
}

// Verificar token
function verifyToken(token) {
  try {
    return jwt.verify(token, process.env.JWT_SECRET, {
      issuer: 'jamconnect-api',
      audience: 'jamconnect-admin'
    });
  } catch (error) {
    return null;
  }
}
```

**Almacenamiento:**
- Guardar en localStorage (para SPA)
- Incluir en header Authorization: Bearer <token>
- Limpiar al logout
- Verificar expiración antes de cada request

### 3. SQL Injection Prevention

**Usar Prepared Statements:**
```javascript
// ✅ CORRECTO - Prepared statement
const [rows] = await db.execute(
  'SELECT * FROM Usuarios WHERE correo_electronico = ?',
  [email]
);

// ❌ INCORRECTO - Vulnerable a SQL injection
const [rows] = await db.execute(
  `SELECT * FROM Usuarios WHERE correo_electronico = '${email}'`
);
```

### 4. XSS Prevention

**Sanitización de Inputs:**
```javascript
// Sanitizar antes de mostrar en UI
function sanitizeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Usar textContent en lugar de innerHTML
element.textContent = userInput; // ✅ Seguro
element.innerHTML = userInput;   // ❌ Vulnerable
```

### 5. CSRF Protection

**Para formularios:**
- Usar tokens CSRF en producción
- Verificar origin/referer headers
- SameSite cookies

```javascript
// Middleware CSRF (ejemplo con csurf)
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

app.post('/api/auth/register', csrfProtection, authController.register);
```

### 6. Rate Limiting

**Prevenir ataques de fuerza bruta:**
```javascript
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // 5 intentos
  message: 'Demasiados intentos de login. Intenta de nuevo en 15 minutos.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.post('/api/auth/login', authLimiter, authController.login);
app.post('/api/auth/register', authLimiter, authController.register);
```

### 7. HTTPS Enforcement

**En producción:**
```javascript
// Middleware para forzar HTTPS
function requireHTTPS(req, res, next) {
  if (!req.secure && req.get('x-forwarded-proto') !== 'https' && process.env.NODE_ENV === 'production') {
    return res.redirect('https://' + req.get('host') + req.url);
  }
  next();
}

app.use(requireHTTPS);
```

### 8. Environment Variables

**Configuración segura (.env):**
```env
# Base de datos
DB_HOST=localhost
DB_USER=jamconnect_user
DB_PASSWORD=secure_password_here
DB_NAME=jamconnect_db

# JWT
JWT_SECRET=your_very_long_random_secret_key_here_min_32_chars
JWT_EXPIRES_IN=24h

# Servidor
NODE_ENV=production
PORT=3000

# CORS
ALLOWED_ORIGINS=https://jamconnect.com,https://admin.jamconnect.com
```

**Nunca commitear .env:**
```gitignore
# .gitignore
.env
.env.local
.env.production
```

### 9. Error Messages

**No exponer información sensible:**
```javascript
// ❌ INCORRECTO - Expone información
if (!user) {
  return res.status(401).json({ message: 'Usuario no encontrado' });
}
if (!isPasswordValid) {
  return res.status(401).json({ message: 'Contraseña incorrecta' });
}

// ✅ CORRECTO - Mensaje genérico
if (!user || !isPasswordValid) {
  return res.status(401).json({ message: 'Credenciales inválidas' });
}
```

### 10. Session Management

**Mejores prácticas:**
- Tokens con expiración corta (24h)
- Refresh tokens para sesiones largas (opcional)
- Invalidar tokens al cambiar contraseña
- Logout limpia tokens del cliente

```javascript
// Logout
exports.logout = (req, res) => {
  // En cliente: localStorage.removeItem('token')
  res.json({ 
    success: true, 
    message: 'Sesión cerrada exitosamente' 
  });
};
```

## Performance Considerations

### 1. Frontend Optimization

**Lazy Loading:**
- Cargar validator.js solo cuando se necesita
- Diferir scripts no críticos

```html
<script src="js/validator.js" defer></script>
```

**Debouncing de Validación:**
```javascript
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Aplicar debounce a validación en tiempo real
const validateEmail = debounce((email) => {
  const result = EmailValidator.validate(email);
  showFeedback(result);
}, 300); // 300ms delay
```

**Minimizar Reflows:**
- Agrupar cambios al DOM
- Usar clases CSS en lugar de estilos inline
- Evitar layout thrashing

### 2. Backend Optimization

**Database Indexing:**
```sql
-- Índice en correo_electronico para búsquedas rápidas
CREATE INDEX idx_correo_electronico ON Usuarios(correo_electronico);

-- Índice en fecha_ultimo_acceso para queries de actividad
CREATE INDEX idx_fecha_ultimo_acceso ON Usuarios(fecha_ultimo_acceso);
```

**Connection Pooling:**
```javascript
// config/db.js
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;
```

**Caching (opcional):**
- Cache de validaciones comunes
- Redis para rate limiting
- Cache de queries frecuentes

### 3. Asset Optimization

**CSS:**
- Minificar en producción
- Usar CSS variables para theming
- Eliminar CSS no usado

**JavaScript:**
- Minificar y uglify en producción
- Tree shaking de dependencias
- Code splitting si es necesario

**Images:**
- Optimizar logo (SVG preferido)
- Lazy load imágenes no críticas
- Usar formatos modernos (WebP)

## Deployment Checklist

### Pre-deployment

- [ ] Todas las variables de entorno configuradas
- [ ] JWT_SECRET es seguro y único
- [ ] Base de datos tiene índices apropiados
- [ ] HTTPS configurado
- [ ] Rate limiting activado
- [ ] CORS configurado correctamente
- [ ] Logs de error configurados
- [ ] Backup de base de datos configurado

### Testing

- [ ] Todas las pruebas unitarias pasan
- [ ] Pruebas de integración pasan
- [ ] Pruebas de seguridad realizadas
- [ ] Pruebas de accesibilidad pasan
- [ ] Pruebas en múltiples navegadores
- [ ] Pruebas en dispositivos móviles

### Monitoring

- [ ] Logging de errores activo
- [ ] Monitoreo de performance
- [ ] Alertas de seguridad configuradas
- [ ] Analytics de uso (opcional)

## Future Enhancements

### Fase 2 (Opcional)

1. **Autenticación de Dos Factores (2FA)**
   - TOTP con Google Authenticator
   - SMS backup codes

2. **Recuperación de Contraseña**
   - Email con token temporal
   - Preguntas de seguridad

3. **OAuth Social Login**
   - Google
   - Facebook
   - GitHub

4. **Gestión de Sesiones**
   - Ver sesiones activas
   - Cerrar sesiones remotas
   - Notificaciones de login

5. **Auditoría**
   - Log de intentos de login
   - Historial de cambios de contraseña
   - Alertas de actividad sospechosa

6. **Mejoras de UX**
   - Autocompletado inteligente
   - Sugerencias de contraseña
   - Verificación de email
   - Onboarding interactivo

