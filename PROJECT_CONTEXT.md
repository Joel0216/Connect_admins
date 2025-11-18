# JAMConnect - Contexto Completo del Proyecto

## 📋 Índice
1. [Descripción General](#descripción-general)
2. [Arquitectura del Sistema](#arquitectura-del-sistema)
3. [Tecnologías Utilizadas](#tecnologías-utilizadas)
4. [Estructura del Proyecto](#estructura-del-proyecto)
5. [Funcionalidades Implementadas](#funcionalidades-implementadas)
6. [Base de Datos](#base-de-datos)
7. [Sistema de Autenticación](#sistema-de-autenticación)
8. [Dashboards](#dashboards)
9. [Validaciones](#validaciones)
10. [Modo Demo](#modo-demo)
11. [Configuración y Despliegue](#configuración-y-despliegue)
12. [Próximos Pasos](#próximos-pasos)

---

## 📖 Descripción General

**JAMConnect** es una plataforma web diseñada para conectar músicos de todo el mundo. Permite a los músicos:
- Crear perfiles detallados con sus instrumentos, géneros y experiencia
- Buscar y filtrar otros músicos por diversos criterios
- Comunicarse mediante mensajería interna
- Organizar y participar en eventos musicales
- Dejar referencias y calificaciones
- Gestionar su disponibilidad horaria

El proyecto incluye dos tipos de usuarios:
- **Usuarios Regulares (Músicos)**: Acceden a funcionalidades de búsqueda, mensajería, perfil, eventos
- **Administradores**: Gestionan usuarios, contenido, reportes y toda la plataforma

---

## 🏗️ Arquitectura del Sistema

### Arquitectura General
```
┌─────────────────────────────────────────────────────────────┐
│                    Cliente (Navegador)                       │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Landing    │  │    Login/    │  │  Dashboards  │      │
│  │     Page     │  │   Register   │  │  (User/Admin)│      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└───────────────────────────┬──────────────────────────────────┘
                            │ HTTP/JSON + JWT
┌───────────────────────────┼──────────────────────────────────┐
│                    Servidor Express (Node.js)                │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Routes Layer                             │   │
│  │  /api/auth/* │ /api/users/* │ /api/messages/*       │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           Middleware Layer                            │   │
│  │  - Validation │ - Auth │ - Rate Limiting             │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │          Controller Layer                             │   │
│  │  authController │ userController │ messageController │   │
│  └──────────────────────────────────────────────────────┘   │
│  ┌──────────────────────────────────────────────────────┐   │
│  │            Model Layer                                │   │
│  │  Usuario │ Perfil │ Mensaje │ Evento │ etc.         │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────────────────────┬──────────────────────────────────┘
                            │
┌───────────────────────────┼──────────────────────────────────┐
│                    Base de Datos MySQL                       │
│                    (Railway - Producción)                    │
└──────────────────────────────────────────────────────────────┘
```



## 💻 Tecnologías Utilizadas

### Backend
- **Node.js** v18+ - Runtime de JavaScript
- **Express.js** v5.1.0 - Framework web
- **MySQL2** v3.15.3 - Driver de base de datos
- **bcrypt** v6.0.0 - Hash de contraseñas
- **jsonwebtoken** v9.0.2 - Autenticación JWT
- **express-validator** - Validación de datos
- **express-rate-limit** - Limitación de peticiones
- **dotenv** v17.2.3 - Variables de entorno
- **cors** v2.8.5 - CORS middleware
- **swagger-jsdoc** v6.2.8 - Documentación API
- **swagger-ui-express** v5.0.1 - UI de Swagger

### Frontend
- **HTML5** - Estructura
- **CSS3** - Estilos (Variables CSS, Flexbox, Grid)
- **JavaScript ES6+** - Lógica del cliente
- **Bootstrap Icons** v1.11.3 - Iconografía

### Base de Datos
- **MySQL** - Base de datos relacional
- **Railway** - Hosting de base de datos

### Herramientas de Desarrollo
- **Git** - Control de versiones
- **npm** - Gestor de paquetes
- **Postman** - Testing de API

---

## 📁 Estructura del Proyecto

```
jamconnect-admin/
├── .env                          # Variables de entorno
├── .gitignore                    # Archivos ignorados por Git
├── package.json                  # Dependencias del proyecto
├── app.js                        # Punto de entrada del servidor
├── README.md                     # Documentación de requerimientos
├── PROJECT_CONTEXT.md            # Este archivo
├── jamconnect_db.sql             # Esquema de base de datos
│
├── .kiro/                        # Configuración de Kiro IDE
│   └── specs/                    # Especificaciones de features
│       └── admin-auth-visual-enhancement/
│           ├── requirements.md   # Requerimientos funcionales
│           ├── design.md         # Diseño técnico
│           └── tasks.md          # Plan de implementación
│
└── src/
    ├── config/
    │   ├── db.js                 # Configuración de MySQL
    │   └── swagger.js            # Configuración de Swagger
    │
    ├── controllers/              # Lógica de negocio
    │   ├── authController.js     # Autenticación
    │   ├── usuarioController.js  # Gestión de usuarios
    │   ├── perfilController.js   # Gestión de perfiles
    │   ├── mensajeController.js  # Mensajería
    │   ├── eventoController.js   # Eventos
    │   └── ...
    │
    ├── middlewares/              # Middlewares
    │   ├── auth.js               # Verificación JWT
    │   └── validationMiddleware.js # Validación de datos
    │
    ├── models/                   # Modelos de datos
    │   ├── Usuario.js            # Modelo de usuario
    │   ├── Perfil.js             # Modelo de perfil
    │   ├── Mensaje.js            # Modelo de mensaje
    │   └── ...
    │
    ├── routes/                   # Rutas de la API
    │   ├── auth.js               # Rutas de autenticación
    │   ├── usuarios.js           # Rutas de usuarios
    │   ├── perfiles.js           # Rutas de perfiles
    │   └── ...
    │
    ├── docs/                     # Documentación
    │   └── validation-reference.md # Referencia de validaciones
    │
    └── public/                   # Archivos estáticos
        ├── index.html            # Landing page
        ├── login.html            # Página de login
        ├── register.html         # Página de registro
        ├── dashboard.html        # Dashboard de admin
        ├── user-dashboard.html   # Dashboard de usuario
        │
        ├── css/
        │   ├── landing.css       # Estilos de landing
        │   ├── auth.css          # Estilos de auth
        │   ├── style.css         # Estilos generales
        │   └── user-dashboard.css # Estilos de dashboard usuario
        │
        ├── js/
        │   ├── landing.js        # Lógica de landing
        │   ├── login.js          # Lógica de login
        │   ├── register.js       # Lógica de registro
        │   ├── dashboard.js      # Lógica de dashboard admin
        │   ├── user-dashboard.js # Lógica de dashboard usuario
        │   └── validators/       # Validadores frontend
        │       ├── validator.js  # Validadores principales
        │       ├── feedback.js   # Gestor de feedback
        │       └── tooltips.js   # Gestor de tooltips
        │
        └── modules/              # Módulos HTML del admin
            ├── usuarios.html
            ├── perfiles.html
            └── ...
```



## ✨ Funcionalidades Implementadas

### 1. Landing Page (index.html)
- **Diseño moderno oscuro** con gradientes y animaciones
- **Hero section** con estadísticas en tiempo real
- **Sección de características** (6 features principales)
- **Cómo funciona** (3 pasos simples)
- **Comunidad** con preview de perfiles
- **Footer** completo con enlaces
- **Navegación responsive** con menú hamburguesa
- **Smooth scrolling** entre secciones
- **Animaciones** de fade-in al hacer scroll

### 2. Sistema de Autenticación

#### Login (login.html)
- **Diseño split-screen** con panel informativo
- **Validación en tiempo real** de email y contraseña
- **Feedback visual** (verde/rojo) por campo
- **Toggle de visibilidad** de contraseña
- **Manejo de errores** específicos (400, 401, 409, 500)
- **Rate limiting** (5 intentos por 15 minutos)
- **Redirección automática** según rol (admin/usuario)

#### Registro (register.html)
- **Diseño split-screen** consistente con login
- **4 campos**: email, nombre completo, contraseña, confirmar contraseña
- **Validación en tiempo real** con feedback inmediato
- **Indicador de fortaleza** de contraseña (débil/media/fuerte)
- **Tooltips informativos** con reglas de validación
- **Contador de caracteres** para campos con límite
- **Validaciones basadas en DB**: VARCHAR(255), tipos, etc.
- **Atributos ARIA** para accesibilidad

### 3. Dashboard de Usuarios (user-dashboard.html)

#### Navegación
- **Sidebar fija** con 7 secciones principales
- **Iconos Bootstrap** en lugar de emojis
- **Badges** para notificaciones pendientes
- **Animaciones** suaves al cambiar de sección

#### Secciones Implementadas

**🏠 Inicio**
- Estadísticas personales (conexiones, mensajes, calificación, eventos)
- Actividad reciente
- Músicos sugeridos con tarjetas
- Animaciones escalonadas

**🔍 Buscar Músicos**
- Filtros por instrumento, género, nivel
- Resultados en grid
- Tarjetas de músico con rating

**💬 Mensajes**
- Lista de conversaciones
- Chat en tiempo real
- Mensajes enviados/recibidos
- Input para nuevos mensajes

**👤 Mi Perfil**
- Foto de perfil
- Información personal
- Instrumentos y géneros (tags)
- Disponibilidad horaria
- Rating y referencias

**📅 Eventos**
- Grid de eventos
- Tarjetas con fecha destacada
- Información de participantes
- Botón para crear eventos

**🔔 Notificaciones**
- Lista de notificaciones
- Indicador de no leídas
- Iconos por tipo de notificación
- Timestamps relativos

**⚙️ Configuración**
- Cambiar contraseña
- Configurar privacidad
- Switches para notificaciones
- Eliminar cuenta (zona peligrosa)

### 4. Dashboard de Administradores (dashboard.html)
- **Sidebar con módulos** de gestión
- **Estadísticas generales** del sistema
- **Gráficos** con Chart.js
- **Bloc de notas** para admins
- **Módulos CRUD** para:
  - Usuarios
  - Perfiles
  - Instrumentos
  - Géneros
  - Muestras multimedia
  - Mensajes
  - Referencias
  - Eventos
  - Bloqueos
  - Reportes

### 5. Sistema de Validación

#### Frontend
- **EmailValidator**: RFC 5322, max 255 chars
- **PasswordValidator**: 8-255 chars, mayúscula, minúscula, número, especial
- **FullNameValidator**: 3-255 chars, solo letras y acentos
- **Feedback en tiempo real** con colores
- **Tooltips informativos** con reglas
- **Contador de caracteres** dinámico

#### Backend
- **express-validator** para validación de datos
- **Sanitización** de inputs (XSS prevention)
- **Prepared statements** (SQL injection prevention)
- **Mensajes de error** específicos y seguros

### 6. Seguridad
- **Bcrypt** para hash de contraseñas (10 salt rounds)
- **JWT** para autenticación (24h expiración)
- **Rate limiting** (5 intentos / 15 min)
- **CORS** configurado
- **Validación dual** (frontend + backend)
- **Mensajes genéricos** para errores de auth (seguridad)

### 7. Modo Demo
- **Acceso sin autenticación** para ver la interfaz
- **Banner informativo** con links a login/registro
- **Datos de demostración** precargados
- **Funcionalidad completa** de UI sin backend



## 🗄️ Base de Datos

### Esquema de Tablas

#### Usuarios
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

#### Perfiles
```sql
CREATE TABLE Perfiles (
    id_perfil INT PRIMARY KEY AUTO_INCREMENT,
    id_usuario INT NOT NULL,
    descripcion_breve TEXT,
    experiencia VARCHAR(50),
    objetivos VARCHAR(255),
    visibilidad ENUM('publico','privado','solo_contactos') DEFAULT 'publico',
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE
);
```

#### Instrumentos
```sql
CREATE TABLE Instrumentos (
    id_instrumento INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(100)
);
```

#### Géneros
```sql
CREATE TABLE Generos (
    id_genero INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL
);
```

#### Mensajes
```sql
CREATE TABLE Mensajes (
    id_mensaje INT PRIMARY KEY AUTO_INCREMENT,
    id_remitente INT NOT NULL,
    id_destinatario INT NOT NULL,
    tipo ENUM('texto','imagen','audio','video') NOT NULL,
    contenido TEXT NOT NULL,
    fecha_envio DATETIME DEFAULT CURRENT_TIMESTAMP,
    estado_lectura BOOLEAN DEFAULT FALSE,
    FOREIGN KEY (id_remitente) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_destinatario) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE
);
```

#### Eventos
```sql
CREATE TABLE Eventos (
    id_evento INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(255) NOT NULL,
    descripcion TEXT,
    fecha_evento DATETIME NOT NULL,
    lugar VARCHAR(255),
    id_organizador INT NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_actualizacion DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (id_organizador) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE
);
```

### Relaciones Principales
- **Usuarios → Perfiles**: 1:1
- **Perfiles → Instrumentos**: N:M (Perfil_Instrumentos)
- **Perfiles → Géneros**: N:M (Perfil_Generos)
- **Usuarios → Mensajes**: 1:N (como remitente y destinatario)
- **Usuarios → Eventos**: 1:N (como organizador)
- **Usuarios → Referencias**: N:M (autor y referenciado)
- **Usuarios → Bloqueos**: N:M (bloqueador y bloqueado)

---

## 🔐 Sistema de Autenticación

### Flujo de Registro
1. Usuario completa formulario con validación en tiempo real
2. Frontend valida formato y restricciones
3. POST a `/api/auth/register` con datos
4. Backend valida con express-validator
5. Verifica email único en DB
6. Hash de contraseña con bcrypt (10 rounds)
7. Crea usuario en DB
8. Genera token JWT (24h)
9. Retorna token + datos de usuario
10. Frontend guarda token en localStorage
11. Redirección a dashboard según rol

### Flujo de Login
1. Usuario ingresa credenciales
2. Frontend valida formato básico
3. POST a `/api/auth/login`
4. Backend busca usuario por email
5. Compara contraseña con bcrypt
6. Actualiza fecha_ultimo_acceso
7. Genera token JWT (24h)
8. Retorna token + datos de usuario
9. Frontend guarda token en localStorage
10. Redirección a dashboard según rol

### Estructura del Token JWT
```javascript
{
  id: userId,           // ID del usuario
  isAdmin: true/false,  // Rol del usuario
  iat: timestamp,       // Fecha de emisión
  exp: timestamp        // Fecha de expiración (24h)
}
```

### Protección de Rutas
```javascript
// Middleware de autenticación
const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No autorizado' });
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido' });
  }
};
```

---

## 📊 Dashboards

### Dashboard de Usuario (Músico)

**Propósito**: Interfaz para que los músicos gestionen su perfil, busquen colaboradores y se comuniquen.

**Características**:
- Diseño oscuro moderno con sidebar fija
- 7 secciones principales con navegación fluida
- Estadísticas personales en tiempo real
- Sistema de mensajería integrado
- Búsqueda avanzada de músicos
- Gestión de perfil completa
- Calendario de eventos
- Centro de notificaciones
- Configuración de cuenta

**Tecnologías**:
- HTML5 semántico
- CSS3 con variables y animaciones
- JavaScript vanilla (ES6+)
- Bootstrap Icons
- LocalStorage para persistencia

### Dashboard de Administrador

**Propósito**: Panel de control para gestionar toda la plataforma.

**Características**:
- Sidebar con módulos de gestión
- Estadísticas generales del sistema
- Gráficos con Chart.js
- CRUD completo para todas las entidades
- Bloc de notas compartido entre admins
- Gestión de reportes y bloqueos
- Moderación de contenido
- Exportación de datos

**Módulos**:
1. Dashboard (estadísticas)
2. Usuarios (CRUD)
3. Perfiles (gestión)
4. Instrumentos (catálogo)
5. Géneros (catálogo)
6. Muestras Multimedia (archivos)
7. Mensajes (moderación)
8. Referencias (gestión)
9. Eventos (gestión)
10. Bloqueos (gestión)
11. Reportes (gestión)



## ✅ Validaciones

### Tabla de Validaciones por Campo

| Campo | Frontend | Backend | Base de Datos |
|-------|----------|---------|---------------|
| **correo_electronico** | RFC 5322 regex, max 255 | isEmail(), maxLength(255) | VARCHAR(255) UNIQUE NOT NULL |
| **contraseña** | 8-255 chars, mayúscula, minúscula, número, especial | matches() para cada requisito | VARCHAR(255) NOT NULL (hash) |
| **nombre_completo** | 3-255 chars, solo letras/espacios/acentos | matches(/^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s']+$/) | VARCHAR(255) NOT NULL |

### Códigos de Error HTTP

| Código | Descripción | Acción Frontend |
|--------|-------------|-----------------|
| 200 | OK | Procesar respuesta exitosa |
| 201 | Created | Mostrar éxito, redirigir |
| 400 | Bad Request | Mostrar errores por campo |
| 401 | Unauthorized | Mensaje genérico, limpiar contraseña |
| 409 | Conflict | Resaltar email, sugerir login |
| 429 | Too Many Requests | Mostrar mensaje de rate limit |
| 500 | Internal Server Error | Mensaje genérico, botón reintentar |
| 503 | Service Unavailable | Mensaje de servicio no disponible |

### Mensajes de Error

**Seguros (no exponen información)**:
- ✅ "Credenciales inválidas" (no especifica si es email o contraseña)
- ✅ "El correo electrónico ya está registrado"
- ✅ "Error del servidor"

**Inseguros (evitar)**:
- ❌ "Usuario no encontrado"
- ❌ "Contraseña incorrecta"
- ❌ "Error en la base de datos: [detalles]"

---

## 🎮 Modo Demo

### Características
- **Acceso sin autenticación** para explorar la interfaz
- **Banner informativo** que indica modo demo
- **Datos de demostración** precargados
- **Funcionalidad completa** de UI
- **Links a login/registro** desde el banner
- **Auto-cierre del banner** después de 10 segundos

### Implementación
```javascript
// Detectar si hay token
const token = localStorage.getItem('token');

// Si no hay token, usar datos de demo
const demoUser = {
  name: 'Demo Usuario',
  email: 'demo@jamconnect.com',
  isDemo: true
};

const currentUser = token ? user : demoUser;

// Mostrar banner si está en modo demo
if (!token) {
  showDemoBanner();
}
```

### Acceso al Modo Demo
1. Ir directamente a `http://localhost:3000/user-dashboard.html`
2. O hacer clic en "Ver Demo" desde la landing page
3. Explorar todas las secciones sin necesidad de registro
4. Hacer clic en "Iniciar Sesión" o "Registrarse" para crear cuenta real

---

## ⚙️ Configuración y Despliegue

### Variables de Entorno (.env)
```env
# Base de datos
MYSQLHOST=shinkansen.proxy.rlwy.net
MYSQLUSER=root
MYSQLPASSWORD=eQFMNcbqiTVfnzCJEsbidsSziAwZKPkm
MYSQLDATABASE=railway
MYSQLPORT=25179

# JWT
JWT_SECRET=tu_secreto_jwt_aqui_min_32_caracteres

# Servidor
NODE_ENV=development
PORT=3000

# Frontend (opcional)
FRONTEND_URL=http://localhost:3000
```

### Instalación Local

1. **Clonar el repositorio**
```bash
git clone <repository-url>
cd jamconnect-admin
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
```bash
cp .env.example .env
# Editar .env con tus credenciales
```

4. **Iniciar el servidor**
```bash
npm start
```

5. **Acceder a la aplicación**
- Landing: http://localhost:3000/
- Login: http://localhost:3000/login.html
- Registro: http://localhost:3000/register.html
- Dashboard Usuario: http://localhost:3000/user-dashboard.html
- Dashboard Admin: http://localhost:3000/dashboard.html
- API Docs: http://localhost:3000/api-docs

### Scripts Disponibles
```json
{
  "start": "node app.js",
  "dev": "nodemon app.js",
  "test": "echo \"Error: no test specified\" && exit 1"
}
```

### Despliegue en Producción

**Backend (Render/Railway)**:
1. Conectar repositorio de Git
2. Configurar variables de entorno
3. Comando de build: `npm install`
4. Comando de start: `npm start`

**Base de Datos (Railway)**:
1. Crear servicio MySQL
2. Importar esquema desde `jamconnect_db.sql`
3. Copiar credenciales a variables de entorno

**Frontend (Netlify/Vercel)**:
- Los archivos estáticos se sirven desde Express
- No requiere despliegue separado

---

## 🚀 Próximos Pasos

### Corto Plazo (MVP)
- [ ] Conectar frontend con backend (cuando DB esté disponible)
- [ ] Implementar búsqueda de músicos funcional
- [ ] Sistema de mensajería en tiempo real (WebSockets)
- [ ] Subida de fotos de perfil
- [ ] Sistema de referencias y calificaciones
- [ ] Gestión de disponibilidad horaria

### Mediano Plazo
- [ ] Notificaciones push
- [ ] Sistema de eventos completo
- [ ] Muestras multimedia (audio/video)
- [ ] Filtros avanzados de búsqueda
- [ ] Geolocalización
- [ ] Chat en tiempo real con Socket.io
- [ ] Recuperación de contraseña por email

### Largo Plazo
- [ ] Aplicación móvil (React Native)
- [ ] Integración con redes sociales
- [ ] Sistema de pagos (membresías premium)
- [ ] Videollamadas integradas
- [ ] Marketplace de servicios musicales
- [ ] Analytics avanzados
- [ ] Machine Learning para recomendaciones

---

## 📚 Documentación Adicional

### Archivos de Referencia
- `README.md` - Requerimientos funcionales completos (36 RFs)
- `src/docs/validation-reference.md` - Referencia de validaciones
- `.kiro/specs/admin-auth-visual-enhancement/` - Especificación del sistema de auth
  - `requirements.md` - 11 requisitos con criterios de aceptación
  - `design.md` - Diseño técnico completo
  - `tasks.md` - 18 tareas de implementación

### API Documentation
- Swagger UI disponible en `/api-docs`
- Documentación inline en cada ruta con JSDoc
- Ejemplos de requests y responses

### Convenciones de Código
- **JavaScript**: ES6+, camelCase para variables, PascalCase para clases
- **CSS**: BEM naming, variables CSS para theming
- **HTML**: Semántico, atributos ARIA para accesibilidad
- **Git**: Commits descriptivos, branches por feature

---

## 👥 Roles y Permisos

### Usuario Regular (Músico)
**Puede**:
- Crear y editar su perfil
- Buscar otros músicos
- Enviar y recibir mensajes
- Crear y participar en eventos
- Dejar referencias
- Bloquear usuarios
- Reportar contenido inapropiado

**No puede**:
- Acceder al panel de administración
- Modificar perfiles de otros usuarios
- Eliminar contenido de otros
- Ver estadísticas globales

### Administrador
**Puede**:
- Todo lo que puede un usuario regular
- Acceder al panel de administración
- Gestionar todos los usuarios
- Moderar contenido
- Ver estadísticas globales
- Gestionar catálogos (instrumentos, géneros)
- Revisar y gestionar reportes
- Suspender o eliminar cuentas

---

## 🎨 Diseño Visual

### Paleta de Colores
```css
--bg-dark: #0a0a0a;              /* Fondo principal */
--bg-dark-secondary: #1a1a1a;    /* Fondo secundario */
--bg-dark-tertiary: #2a2a2a;     /* Fondo terciario */
--primary-color: #009688;         /* Teal - Acento principal */
--primary-dark: #00796b;          /* Teal oscuro */
--primary-light: #4db6ac;         /* Teal claro */
--text-primary: #ffffff;          /* Texto principal */
--text-secondary: #b0b0b0;        /* Texto secundario */
--text-muted: #808080;            /* Texto deshabilitado */
```

### Tipografía
- **Familia**: Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif
- **Tamaños**: 0.75rem - 2rem (12px - 32px)
- **Pesos**: 400 (normal), 500 (medium), 600 (semibold), 700 (bold)

### Animaciones
- **Duración**: 0.3s - 0.5s
- **Easing**: ease, ease-out, ease-in-out
- **Tipos**: fadeIn, slideIn, pulse, bounce
- **Respeta**: prefers-reduced-motion

### Iconografía
- **Librería**: Bootstrap Icons v1.11.3
- **Tamaño**: 1rem - 2.5rem
- **Uso**: Navegación, acciones, estados

---

## 📞 Contacto y Soporte

### Equipo de Desarrollo
- **Proyecto**: JAMConnect
- **Versión**: 1.0.0
- **Última actualización**: Noviembre 2025

### Enlaces Útiles
- Repositorio: [GitHub]
- Documentación API: http://localhost:3000/api-docs
- Issues: [GitHub Issues]
- Wiki: [GitHub Wiki]

---

**Fin del Documento de Contexto**

*Este documento se actualiza continuamente a medida que el proyecto evoluciona.*
