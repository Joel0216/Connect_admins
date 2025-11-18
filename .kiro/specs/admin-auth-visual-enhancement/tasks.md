# Implementation Plan

- [x] 1. Configurar estructura base y dependencias


  - Instalar dependencia express-validator para validación backend
  - Crear estructura de carpetas para nuevos archivos (src/public/js/validators, src/middlewares/validation)
  - Verificar que todas las dependencias existentes estén actualizadas
  - _Requirements: 11.1, 11.2_



- [ ] 2. Crear biblioteca de validación frontend
  - [ ] 2.1 Crear archivo src/public/js/validators/validator.js con clase base FieldValidator
    - Implementar método validate() que retorna { valid, errors }
    - Implementar método showFeedback() para mostrar feedback visual


    - Incluir comentarios documentando cada regla de validación
    - _Requirements: 2.1, 2.2, 2.3, 11.1_
  
  - [ ] 2.2 Implementar EmailValidator en validator.js
    - Validar formato RFC 5322 con regex


    - Validar longitud máxima 255 caracteres (según VARCHAR(255) en DB)
    - Transformar a minúsculas
    - Incluir ejemplos de valores válidos/inválidos en comentarios
    - _Requirements: 3.3, 4.1, 4.2, 4.4, 4.5, 11.4_
  
  - [ ] 2.3 Implementar PasswordValidator en validator.js
    - Validar longitud mínima 8 y máxima 255 caracteres


    - Validar al menos una mayúscula (A-Z)
    - Validar al menos una minúscula (a-z)
    - Validar al menos un número (0-9)
    - Validar al menos un carácter especial
    - Implementar calculateStrength() que retorna 'weak', 'medium', 'strong'
    - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 11.4_


  
  - [ ] 2.4 Implementar FullNameValidator en validator.js
    - Validar longitud mínima 3 y máxima 255 caracteres
    - Validar solo letras, espacios, acentos (á,é,í,ó,ú,ñ) y apóstrofes
    - Rechazar números y caracteres especiales
    - Aplicar trim() antes de validar


    - _Requirements: 6.1, 6.2, 6.3, 6.4, 6.5, 11.4_

- [ ] 3. Crear componente de feedback visual
  - [ ] 3.1 Crear archivo src/public/js/validators/feedback.js con clase FeedbackManager
    - Implementar showFieldFeedback() para mostrar validación en tiempo real
    - Implementar showPasswordStrength() para indicador de fortaleza
    - Implementar updateCharCounter() para contador de caracteres


    - Implementar showGlobalError() para mensajes de error globales
    - Implementar showSuccess() para mensajes de éxito
    - _Requirements: 2.2, 2.3, 5.6, 7.1, 7.2, 7.3_
  
  - [x] 3.2 Crear archivo src/public/js/validators/tooltips.js con clase TooltipManager


    - Definir objeto ValidationTooltips con reglas para email, password, fullName
    - Implementar método init() para inicializar event listeners
    - Implementar método show() para mostrar tooltip al hover
    - Implementar método hide() para ocultar tooltip
    - Implementar método position() para posicionar tooltip correctamente


    - _Requirements: 3.1, 3.2, 11.2_

- [ ] 4. Crear estilos CSS para autenticación
  - [x] 4.1 Crear archivo src/public/css/auth.css con variables CSS


    - Definir paleta de colores (primary, success, error, warning)
    - Definir sistema de tipografía (tamaños, pesos, line-heights)
    - Definir sistema de espaciado (space-1 a space-10)
    - Definir sombras y bordes

    - _Requirements: 1.4, 10.3_
  
  - [ ] 4.2 Implementar estilos para auth-container y auth-card en auth.css
    - Diseño centrado con flexbox
    - Fondo con gradiente

    - Card con sombra y border-radius
    - Animación slideUp al cargar
    - _Requirements: 1.1, 1.2_
  
  - [ ] 4.3 Implementar estilos para form-group y inputs en auth.css
    - Estados normal, focus, valid, invalid

    - Transiciones suaves
    - Bordes de colores según estado
    - _Requirements: 2.2, 2.3_
  


  - [ ] 4.4 Implementar estilos para validation-feedback en auth.css
    - Colores success (verde) y error (rojo)
    - Iconos ✓ y ✗
    - Animaciones de entrada
    - _Requirements: 2.2, 7.1_


  
  - [ ] 4.5 Implementar estilos para password-strength indicator en auth.css
    - Barra de progreso con colores (rojo, naranja, verde)
    - Texto de fortaleza (Débil, Media, Fuerte)


    - Transiciones suaves
    - _Requirements: 5.6_
  
  - [ ] 4.6 Implementar estilos para tooltips en auth.css
    - Fondo oscuro con texto blanco


    - Posicionamiento absoluto
    - Animación fadeIn
    - Lista de reglas con bullets
    - _Requirements: 3.1, 3.2_
  
  - [ ] 4.7 Implementar estilos para char-counter en auth.css
    - Posicionamiento absoluto
    - Color warning cuando se acerca al límite
    - _Requirements: 2.5_
  
  - [x] 4.8 Implementar estilos para botones y alerts en auth.css

    - Botón primary con gradiente
    - Estado disabled
    - Alerts de error y success
    - Animaciones hover y active
    - _Requirements: 2.4, 7.1, 7.2, 7.3_
  
  - [x] 4.9 Implementar estilos responsive en auth.css


    - Media queries para tablet (768px)
    - Media queries para mobile (480px)
    - Ajustes de tamaño de fuente para prevenir zoom en iOS
    - _Requirements: 1.2_
  
  - [ ] 4.10 Implementar estilos de accesibilidad en auth.css
    - Focus visible para navegación con teclado
    - Alto contraste para lectores de pantalla
    - Reducir movimiento para usuarios sensibles (prefers-reduced-motion)
    - _Requirements: 10.1, 10.3, 10.5_



- [ ] 5. Crear página de registro HTML
  - [ ] 5.1 Crear archivo src/public/register.html
    - Estructura HTML con auth-container y auth-card
    - Header con logo, título y descripción
    - Formulario con campos: email, fullName, password, confirmPassword
    - Cada campo con label, input, validation-feedback y char-counter
    - Info icons con data-tooltip para cada campo
    - Password inputs con botón toggle-password

    - Indicador de fortaleza de contraseña
    - Botón submit (inicialmente disabled)
    - Div para globalError
    - Footer con link a login


    - _Requirements: 1.1, 2.1, 2.5, 3.1, 5.6, 8.4_
  
  - [ ] 5.2 Agregar atributos ARIA para accesibilidad en register.html
    - aria-label en inputs
    - aria-describedby para vincular errores
    - aria-live para anuncios dinámicos
    - aria-invalid para campos con error
    - role="alert" en mensajes de error


    - _Requirements: 10.2, 10.4_
  
  - [ ] 5.3 Crear archivo src/public/js/register.js para lógica del formulario
    - Inicializar validadores para cada campo
    - Event listeners para validación en tiempo real (input event)
    - Event listener para submit del formulario
    - Función para habilitar/deshabilitar botón submit según validación
    - Función para toggle de visibilidad de contraseña
    - Función para enviar datos al API /api/auth/register


    - Manejo de respuestas exitosas (guardar token, redirigir)
    - Manejo de errores (400, 409, 500, errores de red)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 7.1, 7.4, 8.4, 9.1, 9.2, 9.3, 9.4_



- [ ] 6. Mejorar página de login HTML
  - [ ] 6.1 Actualizar src/public/login.html con nuevo diseño
    - Aplicar estructura auth-container y auth-card
    - Header con logo, título y descripción
    - Campos email y password con validation-feedback
    - Botón toggle-password para mostrar/ocultar contraseña
    - Link "¿Olvidaste tu contraseña?"
    - Botón submit
    - Div para globalError
    - Footer con link a registro

    - _Requirements: 8.1, 8.2, 8.3, 8.4_
  
  - [ ] 6.2 Agregar atributos ARIA en login.html
    - aria-label, aria-describedby, aria-live, aria-invalid

    - role="alert" en mensajes de error
    - _Requirements: 10.2, 10.4_
  
  - [ ] 6.3 Actualizar src/public/js/login.js con validación en tiempo real
    - Validar formato de email y contraseña antes de enviar
    - Mostrar feedback visual durante escritura
    - Implementar toggle de visibilidad de contraseña
    - Mejorar manejo de errores con mensajes específicos
    - Implementar manejo de errores de red con botón reintentar


    - Mensaje genérico para credenciales incorrectas (seguridad)
    - _Requirements: 8.2, 8.5, 9.1, 9.2, 9.3_


- [ ] 7. Crear middleware de validación backend
  - [ ] 7.1 Crear archivo src/middlewares/validationMiddleware.js
    - Importar express-validator
    - Crear array registerValidation con validaciones para email, password, fullName
    - Email: trim, toLowerCase, notEmpty, isEmail, maxLength 255
    - Password: notEmpty, length 8-255, matches mayúscula/minúscula/número/especial

    - FullName: trim, notEmpty, length 3-255, matches solo letras/espacios/acentos
    - Middleware para formatear errores de validación
    - Crear array loginValidation con validaciones para email y password
    - _Requirements: 4.1, 4.2, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 11.3_

- [ ] 8. Implementar endpoint de registro en backend
  - [ ] 8.1 Actualizar src/routes/auth.js
    - Importar validationMiddleware

    - Agregar ruta POST /api/auth/register con registerValidation middleware
    - Documentación Swagger para endpoint de registro
    - _Requirements: 11.3_
  

  - [ ] 8.2 Crear función register en src/controllers/authController.js
    - Extraer email, password, fullName del body
    - Verificar si email ya existe usando Usuario.findByEmail()
    - Si existe, retornar error 409 con mensaje "El correo electrónico ya está registrado"
    - Hash de contraseña con bcrypt (saltRounds = 10)

    - Crear usuario con Usuario.create() aplicando toLowerCase al email y trim al nombre
    - Generar token JWT con id, isAdmin: true, expiresIn: 24h
    - Retornar 201 con success, message, token, user (id, email, name)
    - Manejo de errores con try-catch, retornar 500 en caso de error
    - _Requirements: 4.3, 4.5, 5.1, 5.2, 5.3, 5.4, 5.5, 6.1, 6.2, 6.3, 6.4, 7.1, 7.2, 9.3, 9.4_

- [x] 9. Mejorar endpoint de login en backend

  - [ ] 9.1 Actualizar ruta POST /api/auth/login en src/routes/auth.js
    - Agregar loginValidation middleware
    - Actualizar documentación Swagger
    - _Requirements: 11.3_

  
  - [ ] 9.2 Actualizar función login en src/controllers/authController.js
    - Aplicar toLowerCase al email antes de buscar
    - Usar mensaje genérico "Credenciales inválidas" para usuario no encontrado o contraseña incorrecta
    - Actualizar fecha_ultimo_acceso después de login exitoso

    - Generar token con expiresIn: 24h
    - Retornar estructura consistente con success, message, token, user
    - Mejorar manejo de errores con códigos HTTP apropiados
    - _Requirements: 8.5, 9.3_


- [ ] 10. Extender modelo Usuario
  - [ ] 10.1 Agregar método updateLastAccess en src/models/Usuario.js
    - Query UPDATE para establecer fecha_ultimo_acceso = NOW()
    - Retornar affectedRows

    - _Requirements: 9.3_
  
  - [ ] 10.2 Agregar método checkEmailExists en src/models/Usuario.js
    - Query SELECT COUNT para verificar si email existe
    - Aplicar toLowerCase al email

    - Retornar boolean
    - _Requirements: 4.3_

- [x] 11. Integrar validación en tiempo real en formularios


  - [ ] 11.1 Implementar event listeners en register.js
    - Listener 'input' en campo email que ejecuta EmailValidator
    - Listener 'input' en campo fullName que ejecuta FullNameValidator
    - Listener 'input' en campo password que ejecuta PasswordValidator y actualiza strength indicator

    - Listener 'input' en campo confirmPassword que verifica coincidencia
    - Actualizar char-counter en cada input para campos con límite
    - Habilitar/deshabilitar botón submit según estado de validación
    - _Requirements: 2.1, 2.2, 2.3, 2.5, 5.6, 5.7_
  
  - [x] 11.2 Implementar event listeners en login.js


    - Listener 'input' en campo email para validación básica
    - Listener 'input' en campo password para validación básica
    - _Requirements: 8.2_
  
  - [ ] 11.3 Inicializar TooltipManager en ambos formularios
    - Llamar tooltipManager.init() al cargar página

    - Configurar tooltips para mostrar reglas de validación
    - _Requirements: 3.1, 3.2_


- [ ] 12. Implementar manejo de errores del servidor en frontend
  - [ ] 12.1 Crear función handleServerResponse en register.js
    - Switch para códigos HTTP: 400, 401, 409, 500, 503
    - Para 400: mostrar errores específicos por campo


    - Para 409: resaltar campo email y sugerir login
    - Para 500/503: mostrar mensaje genérico con botón reintentar
    - Para errores de red: mostrar mensaje de conexión con botón reintentar
    - _Requirements: 7.1, 7.4, 9.1, 9.2, 9.3, 9.4, 9.5_
  
  - [ ] 12.2 Crear función handleServerResponse en login.js
    - Manejo similar a register.js
    - Para 401: mensaje genérico "Credenciales inválidas", limpiar campo password
    - _Requirements: 8.5, 9.1, 9.2, 9.3_

  
  - [ ] 12.3 Implementar función showRetryButton en feedback.js
    - Crear botón "Reintentar" dinámicamente
    - Event listener para reenviar formulario
    - _Requirements: 9.1, 9.5_

- [ ] 13. Implementar funcionalidad de toggle password
  - [x] 13.1 Agregar función togglePasswordVisibility en register.js

    - Event listener en botones .toggle-password
    - Cambiar type de input entre 'password' y 'text'
    - Cambiar icono del botón (👁️ / 👁️‍🗨️)
    - _Requirements: 8.4_
  
  - [x] 13.2 Agregar función togglePasswordVisibility en login.js

    - Misma funcionalidad que register.js
    - _Requirements: 8.4_

- [ ] 14. Agregar navegación con teclado
  - [ ] 14.1 Implementar navegación Tab en register.html
    - Verificar orden correcto de tabindex


    - Enter en último campo envía formulario
    - Escape cierra tooltips
    - _Requirements: 10.1_
  
  - [ ] 14.2 Implementar navegación Tab en login.html
    - Misma funcionalidad que register.html
    - _Requirements: 10.1_

- [ ] 15. Implementar seguridad adicional
  - [ ] 15.1 Agregar rate limiting en src/routes/auth.js
    - Instalar express-rate-limit si no existe
    - Crear authLimiter: 5 intentos por 15 minutos
    - Aplicar a rutas /login y /register
    - _Requirements: 9.3_
  
  - [ ] 15.2 Agregar logging de errores en authController.js
    - Crear función errorLogger que registra timestamp, método, url, error, user
    - Aplicar en bloques catch de register y login
    - No exponer detalles técnicos en respuestas al cliente
    - _Requirements: 7.1, 11.3_

- [ ] 16. Crear documentación de validaciones
  - [ ] 16.1 Crear archivo src/docs/validation-reference.md
    - Tabla mapeando campos de DB con validaciones frontend y backend
    - Documentar tipos de datos, límites, formatos aceptados
    - Incluir ejemplos de valores válidos e inválidos
    - Documentar códigos de error HTTP y sus significados
    - _Requirements: 11.2, 11.3, 11.4, 11.5_

- [ ] 17. Actualizar enlaces de navegación
  - [ ] 17.1 Agregar link a register.html en login.html
    - Footer con texto "¿No tienes cuenta? Regístrate"
    - _Requirements: 1.1_
  
  - [ ] 17.2 Agregar link a login.html en register.html
    - Footer con texto "¿Ya tienes cuenta? Inicia sesión"
    - _Requirements: 8.2_

- [ ] 18. Verificar integración completa
  - [ ] 18.1 Probar flujo completo de registro
    - Abrir register.html en navegador
    - Verificar validación en tiempo real funciona
    - Verificar tooltips se muestran correctamente
    - Verificar indicador de fortaleza de contraseña
    - Enviar formulario con datos válidos
    - Verificar que se crea usuario en DB
    - Verificar que se genera token JWT
    - Verificar redirección a dashboard
    - _Requirements: 1.1, 2.1, 2.2, 3.1, 5.6, 7.2_
  
  - [ ] 18.2 Probar flujo completo de login
    - Abrir login.html en navegador
    - Verificar validación en tiempo real
    - Enviar formulario con credenciales válidas
    - Verificar que se genera token JWT
    - Verificar que se actualiza fecha_ultimo_acceso
    - Verificar redirección a dashboard
    - _Requirements: 8.1, 8.2, 9.3_
  
  - [ ] 18.3 Probar manejo de errores
    - Intentar registro con email duplicado (verificar error 409)
    - Intentar login con credenciales incorrectas (verificar error 401)
    - Enviar datos inválidos (verificar error 400 con detalles)
    - Simular error de red (verificar mensaje y botón reintentar)
    - _Requirements: 7.1, 7.4, 9.1, 9.2, 9.3, 9.4_
  
  - [ ] 18.4 Probar accesibilidad
    - Navegar formularios solo con teclado
    - Verificar que lectores de pantalla anuncian errores
    - Verificar contraste de colores
    - Verificar focus visible
    - _Requirements: 10.1, 10.2, 10.3, 10.4, 10.5_
  
  - [ ] 18.5 Probar responsividad
    - Verificar en desktop (1920x1080)
    - Verificar en tablet (768x1024)
    - Verificar en mobile (375x667)
    - Verificar que tooltips no se salen de pantalla
    - _Requirements: 1.2_
