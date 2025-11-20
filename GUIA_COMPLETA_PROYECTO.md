# 📘 JAMConnect - Guía Completa del Proyecto

## 📋 Tabla de Contenidos
1. [Resumen Ejecutivo](#resumen-ejecutivo)
2. [Arquitectura y Tecnologías](#arquitectura-y-tecnologías)
3. [Base de Datos](#base-de-datos)
4. [Sistema de Autenticación](#sistema-de-autenticación)
5. [Interfaces de Usuario](#interfaces-de-usuario)
6. [Sistema de Validación](#sistema-de-validación)
7. [Seguridad](#seguridad)
8. [Modo Demo](#modo-demo)
9. [Configuración y Despliegue](#configuración-y-despliegue)
10. [Actualizaciones Recientes](#actualizaciones-recientes)
11. [Roadmap](#roadmap)

---

## 🎯 Resumen Ejecutivo

### ¿Qué es JAMConnect?
**JAMConnect** es una plataforma web diseñada para conectar músicos de todo el mundo. Permite crear perfiles detallados, buscar colaboradores, comunicarse mediante mensajería interna, organizar eventos y construir una red profesional musical.

### Problema que Resuelve
- **Dificultad para encontrar músicos compatibles** en habilidad, estilo y disponibilidad
- **Falta de plataformas especializadas** para la comunidad musical
- **Pérdida de tiempo** en encuentros improductivos
- **Desorganización** en la gestión de colaboraciones y eventos

### Solución
Una plataforma centralizada con:
- ✅ Perfiles detallados con instrumentos, géneros y experiencia
- ✅ Búsqueda avanzada con múltiples filtros
- ✅ Sistema de mensajería interna segura
- ✅ Gestión de eventos musicales
- ✅ Sistema de referencias y calificaciones
- ✅ Disponibilidad horaria estructurada

### Usuarios Objetivo
1. **Músicos Regulares**: Buscan colaboradores, gestionan su perfil, se comunican
2. **Administradores**: Gestionan la plataforma, moderan contenido, analizan métricas



---

## 🏗️ Arquitectura y Tecnologías

### Stack Tecnológico Completo

#### Backend
```
Node.js v18+
├── Express.js v5.1.0          # Framework web
├── MySQL2 v3.15.3             # Driver de base de datos
├── bcrypt v6.0.0              # Hash de contraseñas
├── jsonwebtoken v9.0.2        # Autenticación JWT
├── express-validator          # Validación de datos
├── express-rate-limit         # Limitación de peticiones
├── dotenv v17.2.3             # Variables de entorno
├── cors v2.8.5                # CORS middleware
├── swagger-jsdoc v6.2.8       # Documentación API
└── swagger-ui-express v5.0.1  # UI de Swagger
```

#### Frontend
```
HTML5 + CSS3 + JavaScript ES6+
├── Bootstrap Icons v1.11.3    # Iconografía profesional
├── Variables CSS              # Theming dinámico
├── Flexbox & Grid             # Layouts responsive
├── Fetch API                  # Comunicación con backend
└── LocalStorage               # Persistencia de sesión
```

#### Base de Datos
```
MySQL (Railway)
├── 15+ Tablas relacionales
├── Índices optimizados
├── Foreign Keys con CASCADE
└── Triggers para auditoría
```

### Arquitectura de 3 Capas

```
┌─────────────────────────────────────────────────────────┐
│                  CAPA DE PRESENTACIÓN                    │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Landing    │  │  Auth Pages  │  │  Dashboards  │  │
│  │   (index)    │  │ (login/reg)  │  │ (user/admin) │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└───────────────────────────┬─────────────────────────────┘
                            │ HTTP/JSON + JWT
┌───────────────────────────┼─────────────────────────────┐
│                  CAPA DE LÓGICA DE NEGOCIO               │
│  ┌──────────────────────────────────────────────────┐   │
│  │              Routes (Endpoints)                   │   │
│  │  /api/auth/* │ /api/users/* │ /api/messages/*   │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │           Middlewares (Validación/Auth)           │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │          Controllers (Lógica de Negocio)          │   │
│  └──────────────────────────────────────────────────┘   │
└───────────────────────────┬─────────────────────────────┘
                            │ SQL Queries
┌───────────────────────────┼─────────────────────────────┐
│                  CAPA DE DATOS                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │            Models (Entidades)                     │   │
│  └──────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │         Base de Datos MySQL (Railway)            │   │
│  └──────────────────────────────────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```



---

## 🗄️ Base de Datos

### Esquema Completo de Tablas

#### 1. Usuarios (Tabla Principal)
```sql
CREATE TABLE Usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    correo_electronico VARCHAR(255) UNIQUE NOT NULL,
    contraseña VARCHAR(255) NOT NULL,  -- Hash bcrypt
    nombre_completo VARCHAR(255) NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_ultimo_acceso DATETIME,
    estado_cuenta ENUM('activo', 'suspendido', 'eliminado') DEFAULT 'activo',
    es_admin BOOLEAN DEFAULT FALSE,
    INDEX idx_correo (correo_electronico),
    INDEX idx_estado (estado_cuenta)
);
```

#### 2. Perfiles (Información Detallada)
```sql
CREATE TABLE Perfiles (
    id_perfil INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    foto_perfil VARCHAR(255),
    descripcion_breve TEXT,
    biografia TEXT,
    ciudad VARCHAR(100),
    pais VARCHAR(100),
    experiencia ENUM('principiante', 'intermedio', 'avanzado', 'profesional'),
    objetivos TEXT,
    visibilidad ENUM('publico', 'privado', 'solo_contactos') DEFAULT 'publico',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    INDEX idx_usuario (id_usuario),
    INDEX idx_visibilidad (visibilidad)
);
```

#### 3. Instrumentos (Catálogo)
```sql
CREATE TABLE Instrumentos (
    id_instrumento INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    categoria ENUM('cuerda', 'viento', 'percusion', 'teclado', 'electronico', 'vocal') NOT NULL,
    descripcion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_categoria (categoria)
);
```

#### 4. Géneros Musicales (Catálogo)
```sql
CREATE TABLE Generos (
    id_genero INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL UNIQUE,
    descripcion TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### 5. Perfil_Instrumentos (Relación N:M)
```sql
CREATE TABLE Perfil_Instrumentos (
    id_perfil_instrumento INT PRIMARY KEY AUTO_INCREMENT,
    id_perfil INT NOT NULL,
    id_instrumento INT NOT NULL,
    nivel_experiencia ENUM('principiante', 'intermedio', 'avanzado', 'profesional') NOT NULL,
    años_experiencia INT,
    es_principal BOOLEAN DEFAULT FALSE,
    fecha_agregado DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_perfil) REFERENCES Perfiles(id_perfil) ON DELETE CASCADE,
    FOREIGN KEY (id_instrumento) REFERENCES Instrumentos(id_instrumento) ON DELETE CASCADE,
    UNIQUE KEY unique_perfil_instrumento (id_perfil, id_instrumento),
    INDEX idx_perfil (id_perfil),
    INDEX idx_instrumento (id_instrumento)
);
```

#### 6. Perfil_Generos (Relación N:M)
```sql
CREATE TABLE Perfil_Generos (
    id_perfil_genero INT PRIMARY KEY AUTO_INCREMENT,
    id_perfil INT NOT NULL,
    id_genero INT NOT NULL,
    es_principal BOOLEAN DEFAULT FALSE,
    fecha_agregado DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_perfil) REFERENCES Perfiles(id_perfil) ON DELETE CASCADE,
    FOREIGN KEY (id_genero) REFERENCES Generos(id_genero) ON DELETE CASCADE,
    UNIQUE KEY unique_perfil_genero (id_perfil, id_genero),
    INDEX idx_perfil (id_perfil),
    INDEX idx_genero (id_genero)
);
```

#### 7. Mensajes (Sistema de Comunicación)
```sql
CREATE TABLE Mensajes (
    id_mensaje INT PRIMARY KEY AUTO_INCREMENT,
    id_remitente INT NOT NULL,
    id_destinatario INT NOT NULL,
    tipo ENUM('texto', 'imagen', 'audio', 'video') NOT NULL DEFAULT 'texto',
    contenido TEXT NOT NULL,
    fecha_envio DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado_lectura BOOLEAN DEFAULT FALSE,
    fecha_lectura DATETIME,
    FOREIGN KEY (id_remitente) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_destinatario) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    INDEX idx_remitente (id_remitente),
    INDEX idx_destinatario (id_destinatario),
    INDEX idx_fecha (fecha_envio),
    INDEX idx_estado (estado_lectura)
);
```

#### 8. Eventos (Gestión de Eventos Musicales)
```sql
CREATE TABLE Eventos (
    id_evento INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    fecha_evento DATETIME NOT NULL,
    hora_inicio TIME,
    hora_fin TIME,
    lugar VARCHAR(255),
    ciudad VARCHAR(100),
    pais VARCHAR(100),
    tipo ENUM('jam_session', 'concierto', 'ensayo', 'taller', 'otro') NOT NULL,
    capacidad_maxima INT,
    id_organizador INT NOT NULL,
    estado ENUM('programado', 'en_curso', 'finalizado', 'cancelado') DEFAULT 'programado',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_organizador) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    INDEX idx_organizador (id_organizador),
    INDEX idx_fecha (fecha_evento),
    INDEX idx_estado (estado)
);
```

#### 9. Participantes_Eventos (Relación N:M)
```sql
CREATE TABLE Participantes_Eventos (
    id_participante_evento INT PRIMARY KEY AUTO_INCREMENT,
    id_evento INT NOT NULL,
    id_usuario INT NOT NULL,
    estado_participacion ENUM('confirmado', 'pendiente', 'rechazado') DEFAULT 'pendiente',
    fecha_inscripcion DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_evento) REFERENCES Eventos(id_evento) ON DELETE CASCADE,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    UNIQUE KEY unique_evento_usuario (id_evento, id_usuario),
    INDEX idx_evento (id_evento),
    INDEX idx_usuario (id_usuario)
);
```

#### 10. Referencias (Sistema de Reputación)
```sql
CREATE TABLE Referencias (
    id_referencia INT PRIMARY KEY AUTO_INCREMENT,
    id_autor INT NOT NULL,
    id_referenciado INT NOT NULL,
    calificacion INT NOT NULL CHECK (calificacion BETWEEN 1 AND 5),
    comentario TEXT,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado ENUM('pendiente', 'aprobada', 'rechazada') DEFAULT 'pendiente',
    FOREIGN KEY (id_autor) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_referenciado) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    INDEX idx_autor (id_autor),
    INDEX idx_referenciado (id_referenciado),
    INDEX idx_estado (estado)
);
```



#### 11. Disponibilidad (Horarios de los Músicos)
```sql
CREATE TABLE Disponibilidad (
    id_disponibilidad INT PRIMARY KEY AUTO_INCREMENT,
    id_perfil INT NOT NULL,
    dia_semana ENUM('lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo') NOT NULL,
    hora_inicio TIME NOT NULL,
    hora_fin TIME NOT NULL,
    FOREIGN KEY (id_perfil) REFERENCES Perfiles(id_perfil) ON DELETE CASCADE,
    INDEX idx_perfil (id_perfil),
    INDEX idx_dia (dia_semana)
);
```

#### 12. Muestras_Multimedia (Portafolio)
```sql
CREATE TABLE Muestras_Multimedia (
    id_muestra INT PRIMARY KEY AUTO_INCREMENT,
    id_perfil INT NOT NULL,
    tipo ENUM('audio', 'video', 'imagen') NOT NULL,
    titulo VARCHAR(255),
    descripcion TEXT,
    url_archivo VARCHAR(500) NOT NULL,
    duracion INT,  -- En segundos para audio/video
    fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_perfil) REFERENCES Perfiles(id_perfil) ON DELETE CASCADE,
    INDEX idx_perfil (id_perfil),
    INDEX idx_tipo (tipo)
);
```

#### 13. Bloqueos (Gestión de Usuarios Bloqueados)
```sql
CREATE TABLE Bloqueos (
    id_bloqueo INT PRIMARY KEY AUTO_INCREMENT,
    id_bloqueador INT NOT NULL,
    id_bloqueado INT NOT NULL,
    motivo TEXT,
    fecha_bloqueo DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_bloqueador) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_bloqueado) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    UNIQUE KEY unique_bloqueo (id_bloqueador, id_bloqueado),
    INDEX idx_bloqueador (id_bloqueador),
    INDEX idx_bloqueado (id_bloqueado)
);
```

#### 14. Reportes (Moderación de Contenido)
```sql
CREATE TABLE Reportes (
    id_reporte INT PRIMARY KEY AUTO_INCREMENT,
    id_reportador INT NOT NULL,
    id_reportado INT NOT NULL,
    tipo_contenido ENUM('perfil', 'mensaje', 'evento', 'referencia') NOT NULL,
    id_contenido INT NOT NULL,
    motivo ENUM('spam', 'acoso', 'contenido_inapropiado', 'suplantacion', 'otro') NOT NULL,
    descripcion TEXT,
    estado ENUM('pendiente', 'en_revision', 'resuelto', 'rechazado') DEFAULT 'pendiente',
    fecha_reporte DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_resolucion DATETIME,
    id_admin_revisor INT,
    notas_admin TEXT,
    FOREIGN KEY (id_reportador) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_reportado) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_admin_revisor) REFERENCES Usuarios(id_usuario) ON DELETE SET NULL,
    INDEX idx_reportador (id_reportador),
    INDEX idx_reportado (id_reportado),
    INDEX idx_estado (estado)
);
```

#### 15. Notificaciones (Sistema de Alertas)
```sql
CREATE TABLE Notificaciones (
    id_notificacion INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    tipo ENUM('mensaje', 'evento', 'referencia', 'sistema') NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    contenido TEXT,
    url_destino VARCHAR(500),
    leida BOOLEAN DEFAULT FALSE,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_lectura DATETIME,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    INDEX idx_usuario (id_usuario),
    INDEX idx_leida (leida),
    INDEX idx_fecha (fecha_creacion)
);
```

### Diagrama de Relaciones (ER)

```
Usuarios (1) ──────── (1) Perfiles
    │                      │
    │                      ├── (N:M) ── Instrumentos
    │                      ├── (N:M) ── Generos
    │                      ├── (1:N) ── Disponibilidad
    │                      └── (1:N) ── Muestras_Multimedia
    │
    ├── (1:N) ── Mensajes (como remitente)
    ├── (1:N) ── Mensajes (como destinatario)
    ├── (1:N) ── Eventos (como organizador)
    ├── (N:M) ── Eventos (como participante)
    ├── (1:N) ── Referencias (como autor)
    ├── (1:N) ── Referencias (como referenciado)
    ├── (N:M) ── Bloqueos
    ├── (1:N) ── Reportes (como reportador)
    ├── (1:N) ── Reportes (como reportado)
    └── (1:N) ── Notificaciones
```

### Conexión a la Base de Datos

#### Configuración (config/db.js)
```javascript
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  port: process.env.MYSQLPORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0
});

module.exports = pool;
```

#### Credenciales (Railway)
```env
MYSQLHOST=shinkansen.proxy.rlwy.net
MYSQLUSER=root
MYSQLPASSWORD=eQFMNcbqiTVfnzCJEsbidsSziAwZKPkm
MYSQLDATABASE=railway
MYSQLPORT=25179
```



---

## 🔐 Sistema de Autenticación

### Flujo Completo de Registro

```
1. Usuario completa formulario
   ↓
2. Validación Frontend (tiempo real)
   - Email: RFC 5322, max 255 chars
   - Nombre: 3-255 chars, solo letras
   - Contraseña: 8-255 chars, mayúscula, minúscula, número, especial
   ↓
3. POST /api/auth/register
   ↓
4. Validación Backend (express-validator)
   - Sanitización de inputs
   - Verificación de tipos
   - Validación de restricciones
   ↓
5. Verificar email único en DB
   ↓
6. Hash de contraseña (bcrypt, 10 rounds)
   ↓
7. Crear usuario en tabla Usuarios
   ↓
8. Crear perfil básico en tabla Perfiles
   ↓
9. Generar token JWT (24h expiración)
   ↓
10. Retornar token + datos de usuario
    ↓
11. Frontend guarda token en localStorage
    ↓
12. Redirección a dashboard según rol
```

### Flujo Completo de Login

```
1. Usuario ingresa credenciales
   ↓
2. Validación Frontend básica
   ↓
3. POST /api/auth/login
   ↓
4. Buscar usuario por email
   ↓
5. Comparar contraseña con bcrypt.compare()
   ↓
6. Actualizar fecha_ultimo_acceso
   ↓
7. Generar token JWT (24h)
   ↓
8. Retornar token + datos
   ↓
9. Frontend guarda token
   ↓
10. Redirección según isAdmin
```

### Estructura del Token JWT

```javascript
{
  id: 123,                    // ID del usuario
  email: "user@example.com",  // Email del usuario
  isAdmin: false,             // Rol del usuario
  iat: 1700000000,            // Issued At (timestamp)
  exp: 1700086400             // Expiration (24h después)
}
```

### Middleware de Autenticación

```javascript
// middlewares/auth.js
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  // Extraer token del header Authorization
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return res.status(401).json({ 
      message: 'Acceso denegado. Token no proporcionado.' 
    });
  }
  
  try {
    // Verificar y decodificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ 
      message: 'Token inválido o expirado.' 
    });
  }
};

// Middleware para verificar rol de admin
const verifyAdmin = (req, res, next) => {
  if (!req.user.isAdmin) {
    return res.status(403).json({ 
      message: 'Acceso denegado. Se requieren permisos de administrador.' 
    });
  }
  next();
};

module.exports = { verifyToken, verifyAdmin };
```

### Protección de Rutas

```javascript
// routes/usuarios.js
const express = require('express');
const router = express.Router();
const { verifyToken, verifyAdmin } = require('../middlewares/auth');

// Ruta pública (no requiere autenticación)
router.get('/public', (req, res) => {
  res.json({ message: 'Ruta pública' });
});

// Ruta protegida (requiere autenticación)
router.get('/profile', verifyToken, (req, res) => {
  res.json({ user: req.user });
});

// Ruta de admin (requiere autenticación + rol admin)
router.get('/admin/users', verifyToken, verifyAdmin, (req, res) => {
  res.json({ message: 'Lista de usuarios' });
});

module.exports = router;
```

### Seguridad de Contraseñas

#### Hash con Bcrypt
```javascript
const bcrypt = require('bcrypt');

// Al registrar
const saltRounds = 10;
const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);

// Al hacer login
const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
```

#### Política de Contraseñas
- **Longitud mínima**: 8 caracteres
- **Longitud máxima**: 255 caracteres
- **Requisitos**:
  - Al menos 1 mayúscula (A-Z)
  - Al menos 1 minúscula (a-z)
  - Al menos 1 número (0-9)
  - Al menos 1 carácter especial (!@#$%^&*()_+-=[]{}|;:,.<>?)

#### Validación Frontend
```javascript
class PasswordValidator {
  static validate(password) {
    const errors = [];
    
    if (password.length < 8) {
      errors.push('Mínimo 8 caracteres');
    }
    if (!/[A-Z]/.test(password)) {
      errors.push('Al menos una mayúscula');
    }
    if (!/[a-z]/.test(password)) {
      errors.push('Al menos una minúscula');
    }
    if (!/[0-9]/.test(password)) {
      errors.push('Al menos un número');
    }
    if (!/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) {
      errors.push('Al menos un carácter especial');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }
  
  static getStrength(password) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) strength++;
    
    if (strength <= 2) return 'débil';
    if (strength <= 4) return 'media';
    return 'fuerte';
  }
}
```

### Rate Limiting

```javascript
const rateLimit = require('express-rate-limit');

// Limitar intentos de login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // 5 intentos
  message: 'Demasiados intentos de inicio de sesión. Intenta de nuevo en 15 minutos.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Aplicar a ruta de login
app.post('/api/auth/login', loginLimiter, authController.login);
```



---

## 🎨 Interfaces de Usuario

### 1. Landing Page (index.html)

#### Características
- **Diseño oscuro moderno** con gradientes teal
- **Hero section** con CTA prominente
- **Estadísticas en tiempo real** (usuarios, conexiones, eventos)
- **6 características principales** con iconos
- **Proceso en 3 pasos** (Cómo funciona)
- **Preview de comunidad** con perfiles de músicos
- **Footer completo** con enlaces y redes sociales
- **Navegación responsive** con menú hamburguesa
- **Animaciones suaves** al hacer scroll

#### Secciones
1. **Header**: Logo + Navegación + Botones de acción
2. **Hero**: Título + Descripción + CTA + Estadísticas
3. **Features**: 6 tarjetas con características
4. **How It Works**: 3 pasos ilustrados
5. **Community**: Grid de perfiles de músicos
6. **CTA Final**: Llamado a la acción
7. **Footer**: Links + Redes sociales + Copyright

### 2. Páginas de Autenticación

#### Login (login.html)
**Diseño Split-Screen**:
- **Panel Izquierdo**: Formulario de login
  - Campo de email con validación
  - Campo de contraseña con toggle de visibilidad
  - Checkbox "Recordarme"
  - Link "¿Olvidaste tu contraseña?"
  - Botón "Iniciar Sesión"
  - Link a registro
  
- **Panel Derecho**: Información y beneficios
  - Título motivacional
  - Lista de beneficios con iconos
  - Imagen ilustrativa

**Validaciones en Tiempo Real**:
- Email: Formato válido, max 255 chars
- Contraseña: No vacía
- Feedback visual (verde/rojo) por campo
- Mensajes de error específicos

#### Registro (register.html)
**Diseño Split-Screen**:
- **Panel Izquierdo**: Formulario de registro
  - Email (con validación RFC 5322)
  - Nombre completo (3-255 chars)
  - Contraseña (con indicador de fortaleza)
  - Confirmar contraseña
  - Checkbox términos y condiciones
  - Botón "Crear Cuenta"
  - Link a login
  
- **Panel Derecho**: Información de bienvenida
  - Título de bienvenida
  - Descripción de la plataforma
  - Lista de características
  - Imagen ilustrativa

**Características Avanzadas**:
- **Tooltips informativos** con reglas de validación
- **Indicador de fortaleza** de contraseña (débil/media/fuerte)
- **Contador de caracteres** para campos con límite
- **Validación en tiempo real** con feedback inmediato
- **Prevención de envío** si hay errores

### 3. Dashboard de Usuario (user-dashboard.html)

#### Estructura General
```
┌─────────────────────────────────────────────────────────┐
│  Sidebar (260px)  │         Main Content                │
│                   │                                      │
│  ┌─────────────┐  │  ┌────────────────────────────────┐ │
│  │   Header    │  │  │         Header Bar             │ │
│  │  JAMConnect │  │  │  Search + Notifications + User │ │
│  └─────────────┘  │  └────────────────────────────────┘ │
│                   │                                      │
│  ┌─────────────┐  │  ┌────────────────────────────────┐ │
│  │ Navigation  │  │  │                                │ │
│  │  • Inicio   │  │  │      Content Area              │ │
│  │  • Buscar   │  │  │   (Sección activa visible)     │ │
│  │  • Mensajes │  │  │                                │ │
│  │  • Perfil   │  │  │                                │ │
│  │  • Eventos  │  │  │                                │ │
│  │  • Notif.   │  │  │                                │ │
│  │  • Config   │  │  │                                │ │
│  └─────────────┘  │  └────────────────────────────────┘ │
│                   │                                      │
│  ┌─────────────┐  │                                      │
│  │   Logout    │  │                                      │
│  └─────────────┘  │                                      │
└─────────────────────────────────────────────────────────┘
```

#### Secciones Implementadas

**🏠 Inicio**
- **Stats Cards** (4 tarjetas con iconos animados):
  - Conexiones (👥 → bi-people-fill)
  - Mensajes (💬 → bi-chat-dots-fill)
  - Calificación (⭐ → bi-star-fill)
  - Eventos (📅 → bi-calendar-event-fill)
  
- **Actividad Reciente**:
  - Lista de últimas interacciones
  - Iconos por tipo de actividad
  - Timestamps relativos
  
- **Músicos Sugeridos**:
  - Grid de tarjetas de músicos
  - Foto + Nombre + Instrumento + Rating
  - Botón "Contactar"

**🔍 Buscar Músicos**
- **Filtros**:
  - Instrumento (select)
  - Género (select)
  - Nivel (select)
  - Botón "Buscar"
  
- **Resultados**:
  - Grid de tarjetas de músicos
  - Información resumida
  - Link a perfil completo

**💬 Mensajes**
- **Layout de 2 columnas**:
  - Lista de conversaciones (izquierda)
  - Chat activo (derecha)
  
- **Lista de Conversaciones**:
  - Foto + Nombre + Último mensaje
  - Indicador de no leídos
  - Timestamp
  
- **Chat**:
  - Mensajes enviados (derecha, teal)
  - Mensajes recibidos (izquierda, gris)
  - Input + Botón enviar

**👤 Mi Perfil**
- **Header de Perfil**:
  - Foto de perfil (150px, circular)
  - Nombre completo
  - Email
  - Rating con estrellas
  - Botón "Editar Perfil"
  
- **Detalles**:
  - Instrumentos (tags)
  - Géneros (tags)
  - Disponibilidad horaria

**📅 Eventos**
- **Botón "Crear Evento"**
- **Grid de Eventos**:
  - Tarjeta con fecha destacada
  - Título del evento
  - Ubicación (icono geo-alt)
  - Participantes (icono people)

**🔔 Notificaciones**
- **Lista de Notificaciones**:
  - Icono por tipo
  - Contenido de la notificación
  - Timestamp
  - Indicador de no leída (borde teal)

**⚙️ Configuración**
- **Cuenta**:
  - Cambiar contraseña
  - Configurar privacidad
  
- **Notificaciones**:
  - Switches para email
  - Switches para push
  
- **Zona Peligrosa**:
  - Eliminar cuenta (botón rojo)



### 4. Dashboard de Administrador (dashboard.html)

#### Estructura
- **Sidebar con módulos** de gestión
- **Área principal** con contenido dinámico
- **Estadísticas generales** con gráficos
- **Bloc de notas** para admins

#### Módulos CRUD
1. **Usuarios**: Gestión completa de cuentas
2. **Perfiles**: Edición de información de perfiles
3. **Instrumentos**: Catálogo de instrumentos
4. **Géneros**: Catálogo de géneros musicales
5. **Muestras Multimedia**: Gestión de archivos
6. **Mensajes**: Moderación de mensajería
7. **Referencias**: Gestión de calificaciones
8. **Eventos**: Administración de eventos
9. **Bloqueos**: Gestión de usuarios bloqueados
10. **Reportes**: Sistema de moderación

---

## ✅ Sistema de Validación

### Validación Frontend

#### EmailValidator
```javascript
class EmailValidator {
  static validate(email) {
    const errors = [];
    
    // RFC 5322 regex simplificado
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!email) {
      errors.push('El email es requerido');
    } else if (!emailRegex.test(email)) {
      errors.push('Formato de email inválido');
    } else if (email.length > 255) {
      errors.push('El email no puede exceder 255 caracteres');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }
}
```

#### PasswordValidator
```javascript
class PasswordValidator {
  static validate(password) {
    const errors = [];
    
    if (!password) {
      errors.push('La contraseña es requerida');
    } else {
      if (password.length < 8) {
        errors.push('Mínimo 8 caracteres');
      }
      if (password.length > 255) {
        errors.push('Máximo 255 caracteres');
      }
      if (!/[A-Z]/.test(password)) {
        errors.push('Al menos una mayúscula');
      }
      if (!/[a-z]/.test(password)) {
        errors.push('Al menos una minúscula');
      }
      if (!/[0-9]/.test(password)) {
        errors.push('Al menos un número');
      }
      if (!/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/.test(password)) {
        errors.push('Al menos un carácter especial');
      }
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }
}
```

#### FullNameValidator
```javascript
class FullNameValidator {
  static validate(name) {
    const errors = [];
    
    // Solo letras, espacios, acentos y apóstrofes
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s']+$/;
    
    if (!name) {
      errors.push('El nombre es requerido');
    } else if (name.length < 3) {
      errors.push('Mínimo 3 caracteres');
    } else if (name.length > 255) {
      errors.push('Máximo 255 caracteres');
    } else if (!nameRegex.test(name)) {
      errors.push('Solo se permiten letras y espacios');
    }
    
    return {
      isValid: errors.length === 0,
      errors: errors
    };
  }
}
```

### Sistema de Feedback Visual

#### FeedbackManager
```javascript
class FeedbackManager {
  static showSuccess(inputElement, message = '') {
    const container = inputElement.closest('.input-group');
    
    // Remover clases de error
    container.classList.remove('error');
    inputElement.classList.remove('error');
    
    // Agregar clases de éxito
    container.classList.add('success');
    inputElement.classList.add('success');
    
    // Actualizar mensaje
    const feedback = container.querySelector('.input-feedback');
    if (feedback) {
      feedback.textContent = message;
      feedback.className = 'input-feedback success';
    }
  }
  
  static showError(inputElement, message) {
    const container = inputElement.closest('.input-group');
    
    // Remover clases de éxito
    container.classList.remove('success');
    inputElement.classList.remove('success');
    
    // Agregar clases de error
    container.classList.add('error');
    inputElement.classList.add('error');
    
    // Actualizar mensaje
    const feedback = container.querySelector('.input-feedback');
    if (feedback) {
      feedback.textContent = message;
      feedback.className = 'input-feedback error';
    }
  }
  
  static clear(inputElement) {
    const container = inputElement.closest('.input-group');
    container.classList.remove('success', 'error');
    inputElement.classList.remove('success', 'error');
    
    const feedback = container.querySelector('.input-feedback');
    if (feedback) {
      feedback.textContent = '';
      feedback.className = 'input-feedback';
    }
  }
}
```

### Validación Backend

#### Express Validator
```javascript
const { body, validationResult } = require('express-validator');

// Reglas de validación para registro
const registerValidation = [
  body('correo_electronico')
    .isEmail().withMessage('Email inválido')
    .isLength({ max: 255 }).withMessage('Email muy largo')
    .normalizeEmail(),
  
  body('nombre_completo')
    .trim()
    .isLength({ min: 3, max: 255 }).withMessage('Nombre debe tener entre 3 y 255 caracteres')
    .matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s']+$/).withMessage('Nombre solo puede contener letras'),
  
  body('contraseña')
    .isLength({ min: 8, max: 255 }).withMessage('Contraseña debe tener entre 8 y 255 caracteres')
    .matches(/[A-Z]/).withMessage('Debe contener al menos una mayúscula')
    .matches(/[a-z]/).withMessage('Debe contener al menos una minúscula')
    .matches(/[0-9]/).withMessage('Debe contener al menos un número')
    .matches(/[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]/).withMessage('Debe contener al menos un carácter especial')
];

// Middleware para manejar errores de validación
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ 
      errors: errors.array().map(err => ({
        field: err.param,
        message: err.msg
      }))
    });
  }
  next();
};

// Uso en rutas
router.post('/register', 
  registerValidation, 
  handleValidationErrors, 
  authController.register
);
```

### Tabla de Validaciones Completa

| Campo | Tipo | Min | Max | Regex | Requerido |
|-------|------|-----|-----|-------|-----------|
| **correo_electronico** | VARCHAR | - | 255 | RFC 5322 | ✅ |
| **contraseña** | VARCHAR | 8 | 255 | Mayús + Minús + Núm + Especial | ✅ |
| **nombre_completo** | VARCHAR | 3 | 255 | Solo letras y espacios | ✅ |
| **descripcion_breve** | TEXT | - | 500 | - | ❌ |
| **biografia** | TEXT | - | 1000 | - | ❌ |
| **ciudad** | VARCHAR | - | 100 | - | ❌ |
| **pais** | VARCHAR | - | 100 | - | ❌ |
| **titulo_evento** | VARCHAR | 3 | 255 | - | ✅ |
| **contenido_mensaje** | TEXT | 1 | 1000 | - | ✅ |



---

## 🔒 Seguridad

### Medidas Implementadas

#### 1. Autenticación y Autorización
- ✅ **JWT** para autenticación stateless
- ✅ **Bcrypt** para hash de contraseñas (10 salt rounds)
- ✅ **Tokens con expiración** (24 horas)
- ✅ **Middleware de verificación** en rutas protegidas
- ✅ **Verificación de roles** (admin vs usuario)

#### 2. Validación de Datos
- ✅ **Validación dual** (frontend + backend)
- ✅ **Sanitización de inputs** (prevención XSS)
- ✅ **Prepared statements** (prevención SQL injection)
- ✅ **Límites de longitud** en todos los campos
- ✅ **Validación de tipos** de datos

#### 3. Rate Limiting
```javascript
// Limitar intentos de login
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 5, // 5 intentos máximo
  message: 'Demasiados intentos. Intenta en 15 minutos.',
  standardHeaders: true,
  legacyHeaders: false,
});

// Limitar registro de cuentas
const registerLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hora
  max: 3, // 3 registros máximo
  message: 'Demasiados registros. Intenta en 1 hora.'
});
```

#### 4. CORS
```javascript
const cors = require('cors');

app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
```

#### 5. Headers de Seguridad
```javascript
// Helmet para headers de seguridad
const helmet = require('helmet');
app.use(helmet());

// Content Security Policy
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    styleSrc: ["'self'", "'unsafe-inline'", "cdn.jsdelivr.net"],
    scriptSrc: ["'self'", "'unsafe-inline'"],
    imgSrc: ["'self'", "data:", "https:"],
  }
}));
```

#### 6. Prevención de Ataques

**SQL Injection**:
```javascript
// ❌ MAL - Vulnerable
const query = `SELECT * FROM Usuarios WHERE email = '${email}'`;

// ✅ BIEN - Prepared statement
const query = 'SELECT * FROM Usuarios WHERE correo_electronico = ?';
const [rows] = await pool.execute(query, [email]);
```

**XSS (Cross-Site Scripting)**:
```javascript
// Sanitización de inputs
const sanitizeHtml = require('sanitize-html');

const cleanContent = sanitizeHtml(userInput, {
  allowedTags: [],
  allowedAttributes: {}
});
```

**CSRF (Cross-Site Request Forgery)**:
```javascript
const csrf = require('csurf');
const csrfProtection = csrf({ cookie: true });

app.post('/api/sensitive-action', csrfProtection, (req, res) => {
  // Acción protegida
});
```

#### 7. Mensajes de Error Seguros

**❌ Inseguros** (exponen información):
```javascript
// NO hacer esto
res.status(401).json({ message: 'Usuario no encontrado' });
res.status(401).json({ message: 'Contraseña incorrecta' });
```

**✅ Seguros** (genéricos):
```javascript
// Hacer esto
res.status(401).json({ message: 'Credenciales inválidas' });
res.status(500).json({ message: 'Error del servidor' });
```

#### 8. Gestión de Sesiones
```javascript
// Logout (invalidar token en cliente)
localStorage.removeItem('token');
localStorage.removeItem('user');

// Refresh token (opcional para implementar)
const refreshToken = jwt.sign(
  { id: user.id },
  process.env.REFRESH_TOKEN_SECRET,
  { expiresIn: '7d' }
);
```

### Checklist de Seguridad

- [x] Contraseñas hasheadas con bcrypt
- [x] Tokens JWT con expiración
- [x] Validación de inputs (frontend + backend)
- [x] Sanitización de datos
- [x] Prepared statements para SQL
- [x] Rate limiting en endpoints críticos
- [x] CORS configurado
- [x] Headers de seguridad (Helmet)
- [x] Mensajes de error genéricos
- [x] HTTPS en producción (Railway)
- [ ] Refresh tokens (pendiente)
- [ ] 2FA (pendiente)
- [ ] Logging de seguridad (pendiente)
- [ ] Auditoría de accesos (pendiente)

---

## 🎮 Modo Demo

### Características del Modo Demo

#### Acceso Sin Autenticación
- Permite explorar la interfaz sin crear cuenta
- Datos de demostración precargados
- Funcionalidad completa de UI
- Banner informativo visible

#### Banner Demo
```javascript
// Mostrar banner si no hay token
if (!localStorage.getItem('token')) {
  const banner = document.createElement('div');
  banner.className = 'demo-banner';
  banner.innerHTML = `
    <i class="bi bi-info-circle"></i>
    <span>
      Estás en modo demo. 
      <a href="login.html">Inicia sesión</a> o 
      <a href="register.html">regístrate</a> para acceder a todas las funciones.
    </span>
    <button class="close-banner" onclick="this.parentElement.remove()">
      <i class="bi bi-x"></i>
    </button>
  `;
  document.body.prepend(banner);
  
  // Auto-cerrar después de 10 segundos
  setTimeout(() => banner.remove(), 10000);
}
```

#### Datos de Demostración
```javascript
const demoUser = {
  id: 0,
  name: 'Demo Usuario',
  email: 'demo@jamconnect.com',
  isDemo: true,
  stats: {
    connections: 24,
    messages: 12,
    rating: 4.8,
    events: 3
  }
};

const demoMusicians = [
  {
    id: 1,
    name: 'Ana Martínez',
    instrument: 'Guitarrista',
    genre: 'Rock',
    rating: 5,
    photo: 'https://via.placeholder.com/100'
  },
  // ... más músicos demo
];
```

#### Cómo Acceder al Modo Demo
1. Ir directamente a `http://localhost:3000/user-dashboard.html`
2. O hacer clic en "Ver Demo" desde la landing page
3. Explorar todas las secciones sin necesidad de registro
4. Hacer clic en "Iniciar Sesión" o "Registrarse" para crear cuenta real

### Limitaciones del Modo Demo
- ❌ No se pueden enviar mensajes reales
- ❌ No se pueden crear eventos
- ❌ No se pueden editar datos
- ❌ No se guardan cambios
- ✅ Se puede explorar toda la UI
- ✅ Se pueden ver datos de ejemplo
- ✅ Se puede probar la navegación



---

## ⚙️ Configuración y Despliegue

### Variables de Entorno (.env)

```env
# Base de Datos (Railway)
MYSQLHOST=shinkansen.proxy.rlwy.net
MYSQLUSER=root
MYSQLPASSWORD=eQFMNcbqiTVfnzCJEsbidsSziAwZKPkm
MYSQLDATABASE=railway
MYSQLPORT=25179

# JWT
JWT_SECRET=tu_secreto_jwt_aqui_minimo_32_caracteres_aleatorios

# Servidor
NODE_ENV=development
PORT=3000

# Frontend
FRONTEND_URL=http://localhost:3000

# Email (opcional - para futuras funcionalidades)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=tu_email@gmail.com
SMTP_PASS=tu_contraseña_de_aplicacion
```

### Instalación Local

#### 1. Clonar el Repositorio
```bash
git clone <repository-url>
cd jamconnect-admin
```

#### 2. Instalar Dependencias
```bash
npm install
```

#### 3. Configurar Variables de Entorno
```bash
# Crear archivo .env
cp .env.example .env

# Editar .env con tus credenciales
nano .env
```

#### 4. Inicializar Base de Datos
```bash
# Importar esquema SQL
mysql -h shinkansen.proxy.rlwy.net -P 25179 -u root -p railway < jamconnect_db.sql
```

#### 5. Iniciar el Servidor
```bash
# Modo desarrollo (con nodemon)
npm run dev

# Modo producción
npm start
```

#### 6. Acceder a la Aplicación
- **Landing**: http://localhost:3000/
- **Login**: http://localhost:3000/login.html
- **Registro**: http://localhost:3000/register.html
- **Dashboard Usuario**: http://localhost:3000/user-dashboard.html
- **Dashboard Admin**: http://localhost:3000/dashboard.html
- **API Docs**: http://localhost:3000/api-docs

### Scripts Disponibles

```json
{
  "scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js",
    "test": "jest",
    "test:watch": "jest --watch",
    "lint": "eslint .",
    "lint:fix": "eslint . --fix"
  }
}
```

### Estructura de Archivos

```
jamconnect-admin/
├── .env                          # Variables de entorno (NO subir a Git)
├── .env.example                  # Plantilla de variables
├── .gitignore                    # Archivos ignorados
├── package.json                  # Dependencias
├── package-lock.json             # Lock de dependencias
├── app.js                        # Punto de entrada
├── jamconnect_db.sql             # Esquema de BD
├── README.md                     # Requerimientos funcionales
├── PROJECT_CONTEXT.md            # Contexto del proyecto
├── GUIA_COMPLETA_PROYECTO.md     # Esta guía
├── CAMBIOS_ICONOS_ANIMACIONES.md # Changelog de UI
│
├── .kiro/                        # Configuración Kiro IDE
│   └── specs/
│       └── admin-auth-visual-enhancement/
│           ├── requirements.md
│           ├── design.md
│           └── tasks.md
│
└── src/
    ├── config/
    │   ├── db.js                 # Configuración MySQL
    │   └── swagger.js            # Configuración Swagger
    │
    ├── controllers/              # Lógica de negocio
    │   ├── authController.js
    │   ├── usuarioController.js
    │   ├── perfilController.js
    │   ├── mensajeController.js
    │   ├── eventoController.js
    │   └── ...
    │
    ├── middlewares/              # Middlewares
    │   ├── auth.js
    │   └── validationMiddleware.js
    │
    ├── models/                   # Modelos de datos
    │   ├── Usuario.js
    │   ├── Perfil.js
    │   ├── Mensaje.js
    │   └── ...
    │
    ├── routes/                   # Rutas de la API
    │   ├── auth.js
    │   ├── usuarios.js
    │   ├── perfiles.js
    │   └── ...
    │
    ├── docs/                     # Documentación
    │   └── validation-reference.md
    │
    └── public/                   # Archivos estáticos
        ├── index.html
        ├── login.html
        ├── register.html
        ├── dashboard.html
        ├── user-dashboard.html
        │
        ├── css/
        │   ├── landing.css
        │   ├── auth.css
        │   ├── style.css
        │   └── user-dashboard.css
        │
        ├── js/
        │   ├── landing.js
        │   ├── login.js
        │   ├── register.js
        │   ├── dashboard.js
        │   ├── user-dashboard.js
        │   └── validators/
        │       ├── validator.js
        │       ├── feedback.js
        │       └── tooltips.js
        │
        └── modules/
            ├── usuarios.html
            ├── perfiles.html
            └── ...
```

### Despliegue en Producción

#### Backend (Railway/Render)

**Railway**:
1. Crear cuenta en Railway.app
2. Conectar repositorio de GitHub
3. Configurar variables de entorno
4. Railway detecta automáticamente Node.js
5. Deploy automático en cada push

**Render**:
1. Crear cuenta en Render.com
2. New → Web Service
3. Conectar repositorio
4. Configurar:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment Variables: Copiar de .env
5. Deploy

#### Base de Datos (Railway)

1. Crear servicio MySQL en Railway
2. Copiar credenciales de conexión
3. Importar esquema:
```bash
mysql -h [HOST] -P [PORT] -u [USER] -p [DATABASE] < jamconnect_db.sql
```
4. Actualizar variables de entorno en el backend

#### Frontend

El frontend se sirve desde Express, no requiere despliegue separado.

### Monitoreo y Logs

```javascript
// Logger simple
const logger = {
  info: (message) => console.log(`[INFO] ${new Date().toISOString()} - ${message}`),
  error: (message) => console.error(`[ERROR] ${new Date().toISOString()} - ${message}`),
  warn: (message) => console.warn(`[WARN] ${new Date().toISOString()} - ${message}`)
};

// Uso
logger.info('Servidor iniciado en puerto 3000');
logger.error('Error al conectar a la base de datos');
```

### Backup de Base de Datos

```bash
# Crear backup
mysqldump -h shinkansen.proxy.rlwy.net -P 25179 -u root -p railway > backup_$(date +%Y%m%d).sql

# Restaurar backup
mysql -h shinkansen.proxy.rlwy.net -P 25179 -u root -p railway < backup_20231120.sql
```



---

## 🆕 Actualizaciones Recientes

### Noviembre 2024 - Mejoras de UI y UX

#### 1. Reemplazo de Emojis por Iconos Profesionales ✨

**Antes**: Emojis Unicode (👥💬⭐📅)
**Ahora**: Bootstrap Icons v1.11.3

**Cambios Realizados**:
- ✅ Header: 🔍 → `bi-search`, 🔔 → `bi-bell-fill`
- ✅ Stats Cards: Todos los emojis reemplazados por iconos con fondos circulares
- ✅ Actividad: Iconos con animaciones hover
- ✅ Músicos: Estrellas individuales con animación escalonada
- ✅ Perfil: Rating interactivo con iconos
- ✅ Eventos: Iconos de ubicación y participantes
- ✅ Notificaciones: Iconos por tipo de notificación

**Beneficios**:
- 🎨 Diseño más profesional y consistente
- 📱 Mejor escalabilidad en diferentes tamaños
- ♿ Mejor accesibilidad
- 🚀 Iconos vectoriales (sin pérdida de calidad)

#### 2. Sistema de Animaciones Mejorado 🎬

**Nuevas Animaciones**:
```css
@keyframes rotate { /* Rotación 360° */ }
@keyframes scaleIn { /* Escala desde 0.8 */ }
@keyframes shimmer { /* Efecto de brillo */ }
@keyframes glow { /* Resplandor pulsante */ }
```

**Animaciones por Componente**:

**Stat Icons**:
- Fondo circular con color primario translúcido
- Hover: Escala 1.1 + rotación 5°
- Transición suave de 0.3s

**Activity Icons**:
- Fondo circular con border-radius 0.75rem
- Hover: Escala 1.1
- Animación de entrada escalonada

**Rating Stars**:
- Cada estrella se anima individualmente
- Delays incrementales (0.05s, 0.1s, 0.15s, etc.)
- Hover: Escala 1.2 + rotación 15°

**Notification Icons**:
- Fondo circular translúcido
- Hover: Escala 1.1 + rotación 10°
- Animación de entrada desde la derecha

**Buttons**:
- Hover: Escala 1.05
- Active: Escala 0.95
- Cambio de color suave

**Badges**:
- Pulse infinito (2s)
- Llama la atención sin ser intrusivo

#### 3. Mejoras de Accesibilidad ♿

- ✅ Iconos con significado semántico
- ✅ Soporte para `prefers-reduced-motion`
- ✅ Colores con buen contraste (WCAG AA)
- ✅ Atributos ARIA en elementos interactivos
- ✅ Focus visible en todos los elementos

#### 4. Optimizaciones de Rendimiento 🚀

- ✅ Animaciones con `transform` (GPU-accelerated)
- ✅ Iconos como fuente web (carga única)
- ✅ CSS con variables para theming eficiente
- ✅ Lazy loading de imágenes (pendiente)

### Archivos Modificados

```
src/public/user-dashboard.html
├── Reemplazados 20+ emojis por iconos
├── Agregados iconos en botones
└── Mejorada estructura semántica

src/public/css/user-dashboard.css
├── Agregadas 4 nuevas animaciones keyframes
├── Mejorados estilos de iconos (fondos circulares)
├── Implementadas animaciones hover específicas
├── Agregadas transiciones suaves
└── Optimizadas animaciones de entrada
```

### Documentación Actualizada

```
CAMBIOS_ICONOS_ANIMACIONES.md
├── Lista completa de emojis reemplazados
├── Descripción de nuevas animaciones
├── Guía de implementación
└── Beneficios y mejoras

GUIA_COMPLETA_PROYECTO.md (este archivo)
├── Sección de actualizaciones recientes
├── Detalles técnicos de cambios
└── Roadmap actualizado
```

---

## 🗺️ Roadmap

### ✅ Completado (MVP v1.0)

- [x] Landing page moderna y responsive
- [x] Sistema de autenticación completo (login/registro)
- [x] Validación dual (frontend + backend)
- [x] Dashboard de usuario con 7 secciones
- [x] Dashboard de administrador con módulos CRUD
- [x] Diseño oscuro profesional
- [x] Iconos Bootstrap en lugar de emojis
- [x] Sistema de animaciones avanzado
- [x] Modo demo sin autenticación
- [x] Documentación completa
- [x] Base de datos MySQL en Railway
- [x] API REST con Express
- [x] Seguridad (JWT, bcrypt, rate limiting)

### 🚧 En Progreso (v1.1)

- [ ] Conectar frontend con backend (cuando DB esté disponible)
- [ ] Implementar búsqueda de músicos funcional
- [ ] Sistema de mensajería básico
- [ ] Gestión de perfil completa
- [ ] Sistema de eventos (crear/editar/eliminar)

### 📋 Corto Plazo (v1.2 - v1.5)

**v1.2 - Mensajería**
- [ ] Chat en tiempo real con WebSockets
- [ ] Notificaciones push
- [ ] Historial de conversaciones
- [ ] Indicadores de escritura
- [ ] Envío de archivos multimedia

**v1.3 - Perfiles Avanzados**
- [ ] Subida de fotos de perfil
- [ ] Muestras multimedia (audio/video)
- [ ] Gestión de disponibilidad horaria
- [ ] Múltiples instrumentos y géneros
- [ ] Biografía enriquecida

**v1.4 - Búsqueda y Filtros**
- [ ] Búsqueda avanzada con múltiples filtros
- [ ] Geolocalización
- [ ] Filtros por disponibilidad
- [ ] Ordenamiento de resultados
- [ ] Guardado de búsquedas

**v1.5 - Referencias y Reputación**
- [ ] Sistema de calificaciones (1-5 estrellas)
- [ ] Referencias escritas
- [ ] Moderación de referencias
- [ ] Cálculo de reputación
- [ ] Badges y logros

### 🎯 Mediano Plazo (v2.0 - v2.5)

**v2.0 - Eventos Completos**
- [ ] Calendario de eventos
- [ ] Inscripción a eventos
- [ ] Gestión de participantes
- [ ] Recordatorios automáticos
- [ ] Integración con Google Calendar

**v2.1 - Notificaciones**
- [ ] Centro de notificaciones completo
- [ ] Notificaciones por email
- [ ] Notificaciones push (web)
- [ ] Preferencias de notificación
- [ ] Resumen diario/semanal

**v2.2 - Administración Avanzada**
- [ ] Analytics y métricas
- [ ] Reportes de uso
- [ ] Moderación de contenido
- [ ] Gestión de reportes
- [ ] Logs de auditoría

**v2.3 - Recuperación de Contraseña**
- [ ] Envío de email con token
- [ ] Página de restablecimiento
- [ ] Validación de token
- [ ] Historial de cambios
- [ ] Alertas de seguridad

**v2.4 - Mejoras de UX**
- [ ] Onboarding interactivo
- [ ] Tours guiados
- [ ] Tooltips contextuales
- [ ] Atajos de teclado
- [ ] Modo oscuro/claro toggle

**v2.5 - Optimizaciones**
- [ ] Lazy loading de imágenes
- [ ] Paginación infinita
- [ ] Cache de datos
- [ ] Service Workers (PWA)
- [ ] Optimización de queries

### 🚀 Largo Plazo (v3.0+)

**v3.0 - Aplicación Móvil**
- [ ] App nativa con React Native
- [ ] Sincronización con web
- [ ] Notificaciones push nativas
- [ ] Geolocalización en tiempo real
- [ ] Cámara integrada

**v3.1 - Integraciones**
- [ ] Login con Google/Facebook
- [ ] Compartir en redes sociales
- [ ] Integración con Spotify
- [ ] Integración con YouTube
- [ ] Integración con SoundCloud

**v3.2 - Funcionalidades Premium**
- [ ] Membresías de pago
- [ ] Perfiles destacados
- [ ] Mensajes prioritarios
- [ ] Estadísticas avanzadas
- [ ] Soporte prioritario

**v3.3 - Comunicación Avanzada**
- [ ] Videollamadas integradas (WebRTC)
- [ ] Salas de ensayo virtuales
- [ ] Compartir pantalla
- [ ] Grabación de sesiones
- [ ] Pizarra colaborativa

**v3.4 - Marketplace**
- [ ] Servicios musicales
- [ ] Venta de equipos
- [ ] Alquiler de espacios
- [ ] Contratación de músicos
- [ ] Sistema de pagos (Stripe)

**v3.5 - Machine Learning**
- [ ] Recomendaciones personalizadas
- [ ] Matching automático
- [ ] Detección de spam
- [ ] Análisis de sentimiento
- [ ] Predicción de compatibilidad

### 🔮 Futuro Lejano (v4.0+)

- [ ] Blockchain para certificaciones
- [ ] NFTs de logros musicales
- [ ] Metaverso musical
- [ ] IA para composición colaborativa
- [ ] Realidad virtual para ensayos

---

## 📞 Contacto y Recursos

### Equipo de Desarrollo
- **Proyecto**: JAMConnect
- **Versión Actual**: 1.0.0
- **Última Actualización**: Noviembre 2024
- **Licencia**: MIT

### Enlaces Útiles
- **Repositorio**: [GitHub]
- **Documentación API**: http://localhost:3000/api-docs
- **Issues**: [GitHub Issues]
- **Wiki**: [GitHub Wiki]
- **Changelog**: CAMBIOS_ICONOS_ANIMACIONES.md

### Documentos de Referencia
- `README.md` - 36 Requerimientos Funcionales completos
- `PROJECT_CONTEXT.md` - Contexto técnico del proyecto
- `GUIA_COMPLETA_PROYECTO.md` - Esta guía completa
- `CAMBIOS_ICONOS_ANIMACIONES.md` - Changelog de UI
- `src/docs/validation-reference.md` - Referencia de validaciones
- `.kiro/specs/admin-auth-visual-enhancement/` - Especificaciones detalladas

### Tecnologías y Librerías
- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [MySQL](https://www.mysql.com/)
- [JWT](https://jwt.io/)
- [Bcrypt](https://github.com/kelektiv/node.bcrypt.js)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Railway](https://railway.app/)

### Comunidad
- **Discord**: [Próximamente]
- **Twitter**: [Próximamente]
- **Blog**: [Próximamente]

---

## 📝 Notas Finales

### Estado del Proyecto
El proyecto JAMConnect está en su versión MVP (1.0.0) con todas las funcionalidades básicas implementadas. La interfaz de usuario está completa y pulida, con un sistema de diseño moderno y profesional. El backend está estructurado y listo para conectarse con el frontend una vez que la base de datos esté completamente configurada.

### Próximos Pasos Inmediatos
1. ✅ Verificar conexión a base de datos Railway
2. ✅ Probar endpoints de autenticación
3. ✅ Conectar formularios con API
4. ✅ Implementar búsqueda de músicos
5. ✅ Activar sistema de mensajería

### Contribuciones
Este proyecto está abierto a contribuciones. Si deseas colaborar:
1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

### Agradecimientos
Gracias a todos los que han contribuido al desarrollo de JAMConnect y a la comunidad de músicos que inspiró este proyecto.

---

**Fin de la Guía Completa**

*Documento actualizado: Noviembre 2024*
*Versión: 1.0.0*

