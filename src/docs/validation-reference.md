# Referencia de Validaciones - JamConnect Admin

Este documento mapea las validaciones implementadas en el frontend y backend con las restricciones de la base de datos MySQL.

## Tabla de Validaciones por Campo

### correo_electronico (Email)

| Aspecto | Frontend | Backend | Base de Datos |
|---------|----------|---------|---------------|
| **Tipo de dato** | String (email input) | String | VARCHAR(255) |
| **Requerido** | Sí | Sí | NOT NULL |
| **Formato** | RFC 5322 regex: `/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/` | express-validator `isEmail()` | - |
| **Longitud mínima** | - | - | - |
| **Longitud máxima** | 255 caracteres | 255 caracteres | VARCHAR(255) |
| **Único** | Verificación async al enviar | Verificación en DB | UNIQUE |
| **Transformación** | `toLowerCase()` | `toLowerCase()` + `normalizeEmail()` | - |
| **Espacios** | No permitidos | Trim automático | - |

**Ejemplos válidos:**
- `usuario@ejemplo.com`
- `nombre.apellido@dominio.co`
- `admin123@test-site.org`

**Ejemplos inválidos:**
- `usuario@ejemplo` (sin TLD)
- `@ejemplo.com` (sin usuario)
- `usuario@.com` (dominio inválido)
- `usuario ejemplo@test.com` (espacios)

---

### contraseña (Password)

| Aspecto | Frontend | Backend | Base de Datos |
|---------|----------|---------|---------------|
| **Tipo de dato** | String (password input) | String | VARCHAR(255) |
| **Requerido** | Sí | Sí | NOT NULL |
| **Longitud mínima** | 8 caracteres | 8 caracteres | - |
| **Longitud máxima** | 255 caracteres | 255 caracteres | VARCHAR(255) |
| **Mayúscula** | Regex: `/[A-Z]/` | Regex: `/[A-Z]/` | - |
| **Minúscula** | Regex: `/[a-z]/` | Regex: `/[a-z]/` | - |
| **Número** | Regex: `/[0-9]/` | Regex: `/[0-9]/` | - |
| **Carácter especial** | Regex: `/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/` | Regex: `/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/` | - |
| **Almacenamiento** | - | Hash bcrypt (saltRounds: 10) | Hash (~60 caracteres) |
| **Indicador de fortaleza** | Sí (débil/media/fuerte) | No | - |

**Ejemplos válidos:**
- `MyP@ssw0rd`
- `Secure123!`
- `Admin#2024Pass`

**Ejemplos inválidos:**
- `password` (sin mayúscula, número, especial)
- `Pass123` (sin carácter especial)
- `SHORT1!` (menos de 8 caracteres)

---

### nombre_completo (Full Name)

| Aspecto | Frontend | Backend | Base de Datos |
|---------|----------|---------|---------------|
| **Tipo de dato** | String (text input) | String | VARCHAR(255) |
| **Requerido** | Sí | Sí | NOT NULL |
| **Longitud mínima** | 3 caracteres | 3 caracteres | - |
| **Longitud máxima** | 255 caracteres | 255 caracteres | VARCHAR(255) |
| **Caracteres permitidos** | Letras, espacios, acentos (á,é,í,ó,ú,ñ), apóstrofes | Regex: `/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s']+$/` | - |
| **Números** | No permitidos | No permitidos | - |
| **Caracteres especiales** | Solo apóstrofes | Solo apóstrofes | - |
| **Transformación** | `trim()` + normalizar espacios | `trim()` | - |
| **Espacios múltiples** | No permitidos | No permitidos | - |

**Ejemplos válidos:**
- `Juan Pérez`
- `María José García`
- `O'Connor`
- `José María Rodríguez López`

**Ejemplos inválidos:**
- `Juan123` (contiene números)
- `María@García` (contiene caracteres especiales)
- `AB` (menos de 3 caracteres)
- `Juan  Pérez` (espacios múltiples)

---

### fecha_registro (Registration Date)

| Aspecto | Frontend | Backend | Base de Datos |
|---------|----------|---------|---------------|
| **Tipo de dato** | - | - | DATETIME |
| **Requerido** | - | - | Sí |
| **Valor por defecto** | - | - | CURRENT_TIMESTAMP |
| **Modificable** | No | No | No |

---

### fecha_ultimo_acceso (Last Access Date)

| Aspecto | Frontend | Backend | Base de Datos |
|---------|----------|---------|---------------|
| **Tipo de dato** | - | Date | DATETIME |
| **Requerido** | - | No | No |
| **Valor por defecto** | - | - | NULL |
| **Actualización** | - | En cada login exitoso | `NOW()` |

---

### estado_cuenta (Account Status)

| Aspecto | Frontend | Backend | Base de Datos |
|---------|----------|---------|---------------|
| **Tipo de dato** | - | String | ENUM |
| **Valores permitidos** | - | - | 'activo', 'suspendido', 'eliminado' |
| **Valor por defecto** | - | - | 'activo' |
| **Modificable** | No (en registro) | No (en registro) | Sí (por admin) |

---

## Códigos de Error HTTP

### Respuestas Exitosas

| Código | Endpoint | Descripción |
|--------|----------|-------------|
| **200 OK** | POST /api/auth/login | Login exitoso |
| **201 Created** | POST /api/auth/register | Cuenta creada exitosamente |

### Errores del Cliente (4xx)

| Código | Descripción | Mensaje | Acción Frontend |
|--------|-------------|---------|-----------------|
| **400 Bad Request** | Datos de validación inválidos | Errores específicos por campo | Mostrar errores en campos correspondientes |
| **401 Unauthorized** | Credenciales incorrectas | "Credenciales inválidas" | Mensaje genérico, limpiar contraseña |
| **409 Conflict** | Email ya registrado | "El correo electrónico ya está registrado" | Resaltar campo email, sugerir login |
| **429 Too Many Requests** | Rate limit excedido | "Demasiados intentos. Intenta en 15 minutos" | Mostrar mensaje con temporizador |

### Errores del Servidor (5xx)

| Código | Descripción | Mensaje | Acción Frontend |
|--------|-------------|---------|-----------------|
| **500 Internal Server Error** | Error interno del servidor | "Error del servidor" | Mostrar mensaje genérico con botón reintentar |
| **503 Service Unavailable** | Servicio no disponible | "Servicio temporalmente no disponible" | Mostrar mensaje con botón reintentar |

---

## Estructura de Respuestas API

### Registro Exitoso (201)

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

### Login Exitoso (200)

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

### Error de Validación (400)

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
      "message": "La contraseña debe contener al menos una mayúscula"
    }
  ]
}
```

### Email Duplicado (409)

```json
{
  "success": false,
  "message": "El correo electrónico ya está registrado"
}
```

### Credenciales Inválidas (401)

```json
{
  "success": false,
  "message": "Credenciales inválidas"
}
```

### Error del Servidor (500)

```json
{
  "success": false,
  "message": "Error del servidor al crear la cuenta"
}
```

---

## Seguridad

### Rate Limiting

- **Ventana**: 15 minutos
- **Máximo de intentos**: 5
- **Endpoints protegidos**: `/api/auth/login`, `/api/auth/register`
- **Comportamiento**: Bloquea IP después de exceder el límite

### Hashing de Contraseñas

- **Algoritmo**: bcrypt
- **Salt Rounds**: 10
- **Longitud del hash**: ~60 caracteres
- **Almacenamiento**: Campo `contraseña` VARCHAR(255)

### JWT Tokens

- **Algoritmo**: HS256
- **Expiración**: 24 horas
- **Payload**: `{ id, isAdmin, iat }`
- **Almacenamiento**: localStorage (frontend)

### Prevención de Ataques

- **SQL Injection**: Prepared statements (mysql2)
- **XSS**: Sanitización de inputs, uso de textContent
- **CSRF**: Validación de origin (producción)
- **Brute Force**: Rate limiting

---

## Notas de Implementación

1. **Normalización de Email**: Todos los emails se convierten a minúsculas antes de almacenar o comparar
2. **Trim de Strings**: Todos los campos de texto se limpian de espacios al inicio y final
3. **Mensajes de Error**: Los mensajes de error de credenciales son genéricos por seguridad
4. **Logging**: Se registran eventos de autenticación sin información sensible
5. **Validación Dual**: Frontend valida para UX, backend valida para seguridad
6. **Feedback Visual**: Indicadores en tiempo real (verde/rojo) para cada campo
7. **Accesibilidad**: Atributos ARIA para lectores de pantalla
8. **Responsive**: Diseño adaptable a móvil, tablet y desktop

---

## Mantenimiento

Para actualizar validaciones:

1. **Base de Datos**: Modificar esquema en `jamconnect_db.sql`
2. **Backend**: Actualizar `validationMiddleware.js`
3. **Frontend**: Actualizar validadores en `validator.js`
4. **Documentación**: Actualizar este archivo
5. **Tests**: Actualizar casos de prueba

---

**Última actualización**: Noviembre 2025
**Versión**: 1.0.0
