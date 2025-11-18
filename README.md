Especificación de Requerimientos Funcionales (v1.0) 
Proyecto: Plataforma de Conexión de Músicos 
Este documento detalla los 36 Requerimientos Funcionales (RFs) que definen el alcance de la Versión 1.0 de la plataforma. Los requerimientos han sido refactorizados para ser atómicos, inequívocos y verificables. 
Requerimiento Funcional: RF-001 
● Identificador: RF-001 
● Nombre: Autenticación de Usuario 
● Descripción: El sistema debe verificar la identidad de un usuario previamente registrado para otorgarle acceso a las funcionalidades personalizadas de la plataforma. Este proceso es fundamental para proteger la información del usuario y asegurar que solo personas autorizadas puedan interactuar con el sistema. ● Entrada: 
○ Correo electrónico proporcionado por el usuario. 
○ Contraseña proporcionada por el usuario. 
● Proceso: 
○ El sistema recibe las credenciales. 
○ Valida que el campo "Correo electrónico" tenga un formato de email estándar (que contenga @ y un dominio). 
○ Busca el correo electrónico en la base de datos de usuarios. Si no lo encuentra, el proceso termina en fallo. 
○ Si encuentra el correo, el sistema aplica un algoritmo de hash a la contraseña ingresada por el usuario. 
○ Compara el hash resultante con el hash de la contraseña almacenada en la base de datos para ese usuario. 
○ Registra el intento de autenticación (sea exitoso o fallido) para fines de seguridad. 
● Salida: 
○ Éxito: Se genera un token de sesión seguro y se redirige al usuario al panel principal de la aplicación. 
○ Fallo: Se muestra el mensaje de error específico: "Las credenciales no son correctas" (este mensaje es genérico intencionalmente para no revelar si falló el correo o la contraseña). 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ La cuenta de usuario se bloqueará temporalmente tras 5 intentos de autenticación fallidos consecutivos en un periodo de 15 minutos.
○ El tiempo de respuesta del proceso de autenticación, desde que el usuario presiona "Ingresar" hasta que recibe una respuesta, no debe ser superior a 3 segundos. 
● Criterios de Aceptación: 
○ Un usuario con un correo y contraseña válidos puede acceder al sistema. ○ Un usuario que ingresa un correo con formato inválido (ej. "usuario.com") recibe un mensaje de error de formato. 
○ Un usuario que ingresa credenciales incorrectas recibe el mensaje de error: "Las credenciales no son correctas". 
○ La cuenta se bloquea exitosamente después del quinto intento fallido y se notifica al usuario del bloqueo. 
● Dependencias: 
○ RF-002: Registro de Usuario. 
○ Conexión a la base de datos de usuarios. 
● Prioridad: Crítica 
● Estado: En Revisión 
Requerimiento Funcional: RF-002 
● Identificador: RF-002 
● Nombre: Registro de Nuevo Usuario 
● Descripción: El sistema debe permitir que un músico sin cuenta pueda crear un perfil personal y seguro en la plataforma. Esta función es la puerta de entrada a la comunidad, capturando la información inicial necesaria para que el músico pueda empezar a conectar con otros. 
● Entrada: 
○ Nombre completo del usuario. 
○ Correo electrónico. 
○ Contraseña. 
○ Instrumento principal que toca. 
○ Nivel de experiencia (Principiante, Intermedio, Avanzado). 
○ Género(s) musical(es) de interés. 
● Proceso: 
○ El sistema recibe los datos del formulario de registro. 
○ Validación de Correo: Verifica que el correo electrónico tenga un formato válido (contenga @ y un dominio) y consulta la base de datos para asegurar que no esté ya en uso. 
○ Validación de Contraseña: Comprueba que la contraseña cumpla con la política de seguridad: una longitud mínima de 8 caracteres. 
○ Validación de Datos: Asegura que todos los campos obligatorios han sido completados. 
○ Seguridad de Contraseña: Si todas las validaciones son correctas, el sistema aplica un algoritmo de hash de alta seguridad (one-way hash) a la contraseña proporcionada por el usuario. 
○ Creación de Registro: El sistema crea un nuevo registro en la tabla de usuarios con la información del perfil y la contraseña hasheada.
● Salida: 
○ Éxito: Se muestra el mensaje: "Registro completado con éxito" y se redirige al usuario a la página de autenticación (RF-001). Se activa el envío de un correo de bienvenida. 
○ Fallo: Se muestra un mensaje de error específico que orienta al usuario: ■ Error de Correo: "La dirección de correo electrónico ya está en uso." 
■ Error de Contraseña: "La contraseña debe tener al menos 8 
caracteres." 
■ Error de Campos: "Por favor, completa todos los campos 
obligatorios." 
● Usuario/Rol: Músico no registrado / Visitante. 
● Condiciones: 
○ La contraseña del usuario debe almacenarse en la base de datos utilizando un algoritmo de hash de alta seguridad (ej. Bcrypt) para proteger su 
integridad. 
○ La contraseña debe tener una longitud mínima de 8 caracteres. 
○ Tras un registro exitoso, se debe enviar un correo electrónico de bienvenida a la dirección proporcionada. 
● Criterios de Aceptación: 
○ Un visitante puede registrarse exitosamente cuando proporciona datos válidos y únicos. 
○ El sistema rechaza un registro si el correo electrónico ya existe y muestra el mensaje: "La dirección de correo electrónico ya está en uso.". 
○ El sistema rechaza un registro si la contraseña tiene 7 caracteres y muestra el mensaje: "La contraseña debe tener al menos 8 caracteres.". 
○ Al revisar la base de datos, se confirma que la contraseña del nuevo usuario está almacenada de forma hasheada. 
○ El usuario recibe un correo electrónico de bienvenida confirmando su registro. 
● Dependencias: 
○ Conexión a la base de datos de usuarios. 
○ Disponibilidad de un servicio para el envío de correos electrónicos. ● Prioridad: Crítica 
● Estado: En Revisión 
Requerimiento Funcional: RF-003 
● Identificador: RF-003 
● Nombre: Búsqueda y Filtrado de Músicos 
● Descripción: El sistema debe ofrecer una herramienta de búsqueda que permita a los músicos registrados encontrar a otros miembros de la comunidad aplicando filtros específicos. El objetivo es facilitar la localización de colaboradores compatibles en habilidad, estilo y logística, eliminando la incertidumbre y la pérdida de tiempo del proceso de búsqueda actual. 
● Entrada:
○ Uno o más criterios de filtrado seleccionados por el usuario. Los filtros disponibles son: 
■ Instrumento. 
■ Género(s) musical(es). 
■ Nivel de experiencia. 
■ Disponibilidad horaria. 
■ Ubicación (ciudad o municipio). 
● Proceso: 
○ El sistema presenta al usuario la interfaz de búsqueda con los filtros disponibles. 
○ El usuario aplica los filtros deseados. 
○ El sistema construye una consulta a la base de datos que combina los criterios seleccionados con un operador lógico "Y" (AND). 
○ La consulta excluye el perfil del propio usuario que está realizando la búsqueda. 
○ El sistema ordena los resultados por fecha de última actividad descendente (los usuarios activos más recientemente aparecen primero). ○ Se ejecuta la consulta y se procesan los resultados para su visualización, aplicando la lógica de paginación. 
● Salida: 
○ Éxito: Una lista paginada con los perfiles de los músicos que cumplen con los criterios. Cada elemento de la lista debe mostrar la siguiente información de resumen: Foto de perfil, Nombre completo, Instrumento(s) 
principal(es) y Género(s) de interés. 
○ Sin Resultados: Se muestra un mensaje de sistema claro y visible: "No se encontraron músicos que coincidan con tu búsqueda. Intenta ampliar tus criterios." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Rendimiento: El tiempo de respuesta de la búsqueda no debe ser superior a 4 segundos. 
○ Usabilidad: Los resultados de la búsqueda deben estar paginados, mostrando un máximo de 10 perfiles por página. 
○ Acceso: Esta funcionalidad solo es accesible para usuarios que han iniciado sesión (autenticados). 
● Criterios de Aceptación: 
○ Un usuario puede realizar una búsqueda exitosa utilizando un solo filtro (ej. "Nivel = Avanzado") y los resultados son correctos. 
○ Un usuario puede combinar múltiples filtros (ej. "Instrumento = Guitarra" Y "Ubicación = Mérida") para refinar los resultados de manera efectiva. ○ El sistema muestra el mensaje exacto: "No se encontraron músicos..." cuando no hay resultados. 
○ Cada perfil en la lista de resultados es un enlace funcional que dirige al perfil completo del músico (RF-004). 
○ Los resultados de la búsqueda están ordenados, con el usuario de actividad más reciente apareciendo en primer lugar. 
○ La página de resultados muestra un máximo de 10 perfiles. 
● Dependencias:
○ RF-001 (Autenticación de Usuario). 
○ RF-002 (Registro de Nuevo Usuario). 
○ RF-004 (Visualización de Perfil de Músico). 
● Prioridad: Crítica 
● Estado: En Revisión 
Requerimiento Funcional: RF-004 
● Identificador: RF-004 
● Nombre: Visualización de Perfil de Músico 
● Descripción: El sistema debe permitir que un usuario registrado pueda consultar la página de perfil completa y detallada de otro músico. Esta función es crucial para que los usuarios evalúen la compatibilidad a fondo, revisando la experiencia, gustos y disponibilidad de un posible colaborador, cumpliendo con la promesa del proyecto de reducir los encuentros improductivos. 
● Entrada: 
○ El usuario selecciona un perfil de la lista de resultados de búsqueda (RF-003). 
○ El sistema recibe el identificador único del perfil que debe mostrar. ● Proceso: 
○ A partir del identificador, el sistema consulta la base de datos para obtener toda la información pública del perfil del músico seleccionado. 
○ Verifica que el usuario que realiza la solicitud esté autenticado (sesión activa). 
○ El sistema estructura y formatea todos los datos recuperados para presentarlos en la página de perfil. 
● Salida: 
○ Se renderiza la página de perfil del músico seleccionado, mostrando de forma clara y ordenada la siguiente información: 
■ Identidad: Foto de perfil, Nombre completo. 
■ Estado: Estado de Disponibilidad (según RF-034). 
■ Información Musical: 
■ Lista de instrumentos (con nivel de experiencia, según 
RF-013). 
■ Lista de géneros musicales (según RF-015). 
■ Muestras multimedia añadidas (según RF-025). 
■ Información de Colaboración: 
■ Objetivos de colaboración (según RF-027). 
■ Disponibilidad horaria estructurada (según RF-017). 
■ Información Personal: 
■ Biografía o descripción. 
■ Ubicación (específicamente: Ciudad/Municipio). 
■ Reputación: 
■ Referencias públicas aprobadas (según RF-032). 
■ Acción Principal: Un botón visible con el texto "Contactar". 
● Usuario/Rol: Músico Registrado.
● Condiciones: 
○ Privacidad: La información sensible del usuario (como correo electrónico, fecha de registro) no debe ser visible en esta página de perfil pública. ○ Rendimiento: El tiempo de carga de la página de perfil no debe exceder los 3 segundos. 
○ Acceso: Un usuario no autenticado que intente acceder a la URL de un perfil debe ser redirigido a la página de autenticación (RF-001). 
● Criterios de Aceptación: 
○ Al hacer clic en un perfil desde la búsqueda, se carga la página de perfil correcta y completa del músico seleccionado. 
○ Toda la información definida en la "Salida" (Nombre, Estado, Instrumentos, Géneros, Ubicación, Disponibilidad, Muestras, Referencias) se muestra correctamente. 
○ El botón con el texto "Contactar" está presente y funcional. 
○ Se verifica que el correo electrónico del usuario no es visible en la página. ○ Un usuario no autenticado que intenta acceder a la URL del perfil es redirigido exitosamente a la página de autenticación. 
● Dependencias: 
○ RF-001, RF-003, RF-005, RF-013, RF-015, RF-017, RF-025, RF-027, RF-032, RF-034. 
● Prioridad: Crítica 
● Estado: En Revisión 
Requerimiento Funcional: RF-005 
● Identificador: RF-005 
● Nombre: Sistema Básico de Contacto 
● Descripción: El sistema debe proporcionar una funcionalidad de mensajería interna que permita a un usuario iniciar una conversación privada y segura con otro músico. Esta herramienta es esencial para que los usuarios puedan discutir intereses y coordinar una posible colaboración sin compartir su información de contacto personal de inmediato. 
● Entrada: 
○ El Usuario A (Remitente) presiona el botón "Contactar" en el perfil del Usuario B (Destinatario). 
○ El Usuario A escribe un mensaje de texto en un campo de composición. ○ El Usuario A presiona el botón "Enviar". 
● Proceso: 
○ El sistema recibe el contenido del mensaje, el ID del remitente y el ID del destinatario. 
○ Validación: Valida que el contenido del mensaje no esté vacío y que no exceda el límite de 1000 caracteres. 
○ Seguridad: Sanitiza el texto del mensaje para neutralizar cualquier código malicioso (prevenir ataques XSS). 
○ Almacenamiento: Crea un nuevo registro de mensaje en la base de datos, asociándolo a una conversación entre el Usuario A y el Usuario B.
○ Notificación: Dispara dos eventos de notificación para el Usuario B (en app RF-018 y por correo RF-029). 
● Salida: 
○ Éxito (para el Remitente): Se muestra el mensaje de confirmación: "Mensaje enviado exitosamente." El usuario es redirigido a la pantalla de la conversación (RF-010). 
○ Fallo (para el Remitente): Se muestra un mensaje de error específico y el mensaje no se envía: 
■ Error de vacío: "El mensaje no puede estar vacío." 
■ Error de límite: "El mensaje no puede exceder los 1000 
caracteres." 
○ Para el Destinatario: El Usuario B recibe notificaciones (RF-018, RF-029). ● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Límite de Caracteres: El texto del mensaje no puede exceder los 1000 caracteres. 
○ Naturaleza del Sistema: Para el MVP, el sistema de contacto es asíncrono (como un correo interno), no un chat en tiempo real. 
○ Restricción: Un usuario no puede enviarse mensajes a sí mismo. ● Criterios de Aceptación: 
○ Un usuario puede enviar un mensaje de texto válido (no vacío y de 1000 caracteres o menos) a otro músico. 
○ El sistema rechaza un mensaje vacío y muestra el mensaje: "El mensaje no puede estar vacío.". 
○ El sistema rechaza un mensaje de 1001 caracteres y muestra el mensaje: "El mensaje no puede exceder los 1000 caracteres.". 
○ El destinatario recibe una notificación en la aplicación (RF-018). 
○ El destinatario recibe una notificación por correo, asumiendo que tiene las notificaciones de "Nuevos Mensajes" activadas (RF-029). 
○ Un usuario no puede iniciar una conversación consigo mismo (el botón "Contactar" no es visible en su propio perfil, RF-036). 
● Dependencias: 
○ RF-004 (Visualización de Perfil de Músico) 
○ RF-010 (Visualización de Conversación Detallada) 
○ RF-018 (Centro de Notificaciones) 
○ RF-029 (Configurar Preferencias de Notificación) 
● Prioridad: Crítica 
● Estado: En Revisión 
Requerimiento Funcional: RF-006 
● Identificador: RF-006 
● Nombre: Editar Información del Perfil 
● Descripción: El sistema debe proporcionar una interfaz para que el usuario pueda modificar la información de su propio perfil después del registro inicial. Esto asegura
que los datos presentados a otros músicos sean siempre precisos y reflejen la situación actual del usuario. 
● Entrada: 
○ El usuario navega a la sección "Editar Perfil". 
○ Nuevos valores para uno o más de los siguientes campos: 
■ Nombre completo. 
■ Foto de perfil (archivo de imagen). 
■ Biografía o descripción personal. 
■ Ubicación (ciudad/municipio). 
○ El usuario confirma los cambios (presiona un botón "Guardar Cambios"). ● Proceso: 
○ El sistema carga la información actual del perfil del usuario en un formulario editable. 
○ El usuario modifica los campos deseados. 
○ Al recibir la confirmación, el sistema valida los nuevos datos: 
■ Foto de Perfil: Verifica que el archivo cumpla con las condiciones (formato y tamaño). 
■ Biografía: Verifica que el texto no exceda el límite de caracteres. ○ Si las validaciones son correctas, el sistema actualiza los registros correspondientes en la base de datos con la nueva información. 
● Salida: 
○ Éxito: Se muestra el mensaje de confirmación: "Perfil actualizado correctamente." y el usuario ve su perfil con la información ya actualizada. ○ Fallo: Se muestra un mensaje de error específico si algún dato es inválido: ■ Error de Foto: "El archivo de imagen no es válido. Solo se 
aceptan JPG o PNG de hasta 3 MB." 
■ Error de Biografía: "La biografía no puede exceder los 1000 caracteres." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Seguridad: El sistema solo debe permitir que un usuario modifique su propio perfil. 
○ Gestión de Archivos: El sistema debe tener un límite de tamaño para la carga de la foto de perfil de 3 MB y solo aceptar formatos JPG y PNG. ○ Límite de Texto: El campo de "Biografía" tendrá un límite máximo de 1000 caracteres. 
○ Funciones Delegadas: La gestión de Instrumentos (RF-013/014), Géneros (RF-015/016), Disponibilidad (RF-017), Objetivos (RF-027) y Muestras Multimedia (RF-025, RF-026) se realiza en esta misma página, pero sus lógicas específicas están definidas en sus respectivos requerimientos. ● Criterios de Aceptación: 
○ Un usuario puede acceder a un formulario con sus datos de perfil actuales precargados. 
○ Un usuario puede modificar exitosamente su nombre, biografía (con 1000 caracteres o menos) y ubicación. 
○ Un usuario puede subir una nueva foto de perfil (JPG o PNG, menor a 3 MB) y esta reemplaza a la anterior.
○ El sistema rechaza la subida de un archivo de 4 MB y muestra el mensaje de error: "El archivo de imagen no es válido...". 
○ El sistema rechaza la subida de un archivo .gif y muestra el mensaje de error: "El archivo de imagen no es válido...". 
○ El sistema rechaza una biografía de 1001 caracteres y muestra el mensaje de error: "La biografía no puede exceder los 1000 caracteres.". 
○ Un usuario no puede acceder ni modificar la página de edición de perfil de otro usuario. 
● Dependencias: 
○ RF-001 (Autenticación de Usuario). 
○ RF-002 (Registro de Nuevo Usuario). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-007 
● Identificador: RF-007 
● Nombre: Cambiar Contraseña 
● Descripción: El sistema debe permitir que un usuario autenticado (que ha iniciado sesión) cambie su contraseña de acceso. Esta función es vital para que los usuarios puedan mantener la seguridad de sus cuentas. 
● Entrada: 
○ Contraseña Actual (para verificación). 
○ Contraseña Nueva. 
○ Confirmación de Contraseña Nueva. 
● Proceso: 
○ El sistema solicita al usuario que ingrese su contraseña actual y la nueva contraseña dos veces. 
○ Verificación: El sistema hashea la "Contraseña Actual" ingresada y la compara con la que está almacenada en la base de datos para el usuario actual. Si no coincide, el proceso se detiene. 
○ Validación: Si la verificación es exitosa, el sistema comprueba que los campos "Contraseña Nueva" y "Confirmación de Contraseña Nueva" sean idénticos. 
○ Política de Seguridad: Se valida que la "Contraseña Nueva" cumpla con la política de seguridad del sistema (longitud mínima de 8 caracteres). 
○ Actualización: Si todas las validaciones son correctas, el sistema hashea la "Contraseña Nueva" y actualiza el campo correspondiente en la base de datos del usuario. 
○ Notificación: El sistema dispara el envío de un correo electrónico de seguridad al usuario (según RF-029), informándole que su contraseña ha sido cambiada. 
● Salida: 
○ Éxito: Se muestra un mensaje de confirmación en pantalla: "Contraseña actualizada con éxito." 
○ Fallo: Se muestra un mensaje de error específico según la causa del fallo:
■ Error de Verificación: "La contraseña actual es incorrecta." 
■ Error de Validación: "Las nuevas contraseñas no coinciden." 
■ Error de Política: "La nueva contraseña debe tener al menos 8 caracteres." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Seguridad: Es obligatorio verificar la contraseña actual del usuario antes de permitir el cambio. 
○ Política de Seguridad: La nueva contraseña debe tener una longitud mínima de 8 caracteres. 
○ Notificación: Se debe enviar obligatoriamente una notificación por correo electrónico (tipo "Alerta de Seguridad", ver RF-029) al usuario cada vez que su contraseña se cambie con éxito. 
● Criterios de Aceptación: 
○ Un usuario puede cambiar su contraseña si proporciona correctamente su contraseña actual y una nueva contraseña válida (mínimo 8 caracteres). ○ El sistema impide el cambio y muestra el mensaje: "La contraseña actual es incorrecta." si la contraseña actual no es válida. 
○ El sistema impide el cambio y muestra el mensaje: "Las nuevas contraseñas no coinciden." si la nueva contraseña y su confirmación son diferentes. ○ El sistema impide el cambio y muestra el mensaje: "La nueva contraseña debe tener al menos 8 caracteres." si la nueva contraseña tiene 7 caracteres. ○ Tras un cambio exitoso, el usuario recibe un correo electrónico de alerta de seguridad. 
○ Después del cambio, el usuario puede iniciar sesión (RF-001) con su nueva contraseña. 
● Dependencias: 
○ RF-001 (Autenticación de Usuario). 
○ RF-029 (Configurar Preferencias de Notificación por Correo). 
○ Servicio de envío de correos electrónicos. 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-008 
● Identificador: RF-008 
● Nombre: Recuperación de Contraseña 
● Descripción: El sistema debe ofrecer un mecanismo automatizado y seguro para que un usuario que ha olvidado su contraseña pueda restablecerla y recuperar el acceso a su cuenta. 
● Entrada: 
○ Paso 1: El correo electrónico del usuario, ingresado en la página de "¿Olvidaste tu contraseña?". 
○ Paso 2: La interacción del usuario con un enlace único enviado a su correo. ○ Paso 3: La nueva contraseña y su confirmación, ingresadas en una página de restablecimiento.
● Proceso: 
○ El usuario ingresa su correo electrónico y solicita el restablecimiento. ○ El sistema valida que el correo exista en la base de datos. 
○ Seguridad (Paso 1): Si el correo existe, el sistema genera un token de seguridad único, de un solo uso y con una expiración de 60 minutos. ○ El sistema almacena el token (o un hash del mismo) asociado a la cuenta del usuario. 
○ Se envía un correo electrónico al usuario con un enlace que contiene dicho token. 
○ El usuario hace clic en el enlace y es dirigido a la página de restablecimiento. ○ Seguridad (Paso 2): El sistema valida que el token del enlace sea válido, no haya expirado (menos de 60 minutos) y no haya sido utilizado. 
○ Si el token es válido, se le presenta al usuario un formulario para ingresar su nueva contraseña. 
○ Se valida que la nueva contraseña y su confirmación coincidan y cumplan la política de seguridad (mínimo 8 caracteres). 
○ El sistema hashea la nueva contraseña, actualiza el registro del usuario e invalida el token de recuperación. 
○ Se envía un correo final de confirmación al usuario notificando que su contraseña ha sido cambiada (tipo "Alerta de Seguridad", RF-029). ● Salida: 
○ Respuesta al Correo (Paso 1): Independientemente de si el correo existe o no, el sistema muestra un mensaje genérico para no confirmar cuentas: "Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña." 
○ Respuesta al Token (Paso 2): 
■ Fallo (Token Inválido/Expirado): Se muestra el mensaje: "El enlace de recuperación es inválido o ha expirado. Por favor, solicita uno nuevo." 
○ Respuesta al Restablecimiento (Paso 3): 
■ Éxito: Se muestra el mensaje: "Tu contraseña se ha restablecido correctamente. Ahora puedes iniciar sesión." 
■ Fallo (No coinciden): "Las nuevas contraseñas no coinciden." ■ Fallo (Política): "La nueva contraseña debe tener al menos 8 caracteres." 
● Usuario/Rol: Músico Registrado (no autenticado). 
● Condiciones: 
○ Seguridad del Token: El enlace de recuperación enviado por correo debe expirar exactamente 60 minutos después de ser generado. 
○ Uso Único del Token: Un token de recuperación solo puede ser utilizado una vez. 
○ Política de Contraseña: La nueva contraseña debe tener una longitud mínima de 8 caracteres. 
● Criterios de Aceptación: 
○ Un usuario con un correo registrado puede solicitar la recuperación y recibe el correo con el enlace. 
○ Un usuario que hace clic en un enlace válido antes de 60 minutos es llevado a la página para crear una nueva contraseña.
○ El sistema rechaza el acceso y muestra el mensaje "El enlace... ha expirado" si el enlace se usa 61 minutos después. 
○ Un usuario puede establecer una nueva contraseña que cumpla con los 8 caracteres. 
○ Tras el restablecimiento, el usuario recibe un correo de confirmación y puede iniciar sesión con la nueva contraseña. 
● Dependencias: 
○ RF-002 (Registro de Nuevo Usuario). 
○ RF-007 (Política de 8 caracteres). 
○ RF-029 (Configurar Preferencias de Notificación por Correo). 
○ Servicio de envío de correos electrónicos. 
● Prioridad: Crítica 
● Estado: En Revisión 
Requerimiento Funcional: RF-009 
● Identificador: RF-009 
● Nombre: Visualización de la Lista de Conversaciones 
● Descripción: El sistema debe presentar al usuario una interfaz, a modo de "bandeja de entrada", que liste todas las conversaciones que ha mantenido. Esta vista centralizada es esencial para que el usuario pueda gestionar sus comunicaciones, identificar rápidamente nuevos mensajes y acceder a hilos de conversación específicos. 
● Entrada: 
○ El usuario autenticado hace clic en el enlace o ícono de "Mensajes" en la navegación principal de la aplicación. 
● Proceso: 
○ El sistema recibe la solicitud del usuario para ver sus conversaciones. ○ Realiza una consulta a la base de datos para obtener todos los hilos de conversación en los que el ID del usuario actual está presente como 
participante. 
○ Para cada conversación, recupera la información de resumen: el nombre y la foto del otro participante, un fragmento del último mensaje enviado y su fecha/hora. 
○ El sistema ordena la lista de conversaciones en orden cronológico inverso (basado en la fecha/hora del último mensaje, de más reciente a más 
antiguo). 
○ Determina cuáles de estas conversaciones contienen mensajes no leídos por el usuario actual para poder mostrar un indicador. 
● Salida: 
○ Una lista ordenada de resúmenes de conversación. Cada elemento en la lista debe mostrar: 
■ La foto de perfil del otro músico. 
■ El nombre del otro músico. 
■ Un fragmento del último mensaje de la conversación. 
■ La fecha u hora del último mensaje.
■ Un indicador visual si la conversación contiene mensajes sin leer. 
○ Si el usuario no tiene conversaciones, se muestra el mensaje informativo: "Aún no tienes mensajes. ¡Busca un músico para iniciar una 
conversación!" 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Rendimiento: La carga de la lista de conversaciones no debe exceder los 3 segundos. 
○ Privacidad: Un usuario solo puede ver las conversaciones en las que participa directamente. 
● Criterios de Aceptación: 
○ Un usuario puede navegar a una página que muestra correctamente la lista de todas sus conversaciones. 
○ La lista está ordenada, con la conversación que tiene el mensaje más reciente en la parte superior. 
○ Cada elemento de la lista muestra correctamente la información de resumen (foto, nombre, fragmento, fecha). 
○ Las conversaciones con mensajes no leídos se distinguen visualmente. ○ Hacer clic en el resumen de una conversación redirige al usuario a la vista detallada de esa conversación (RF-010). 
○ El sistema muestra el mensaje exacto: "Aún no tienes mensajes..." cuando el usuario no tiene ninguna conversación. 
● Dependencias: 
○ RF-001 (Autenticación de Usuario). 
○ RF-005 (Sistema Básico de Contacto). 
○ RF-010 (Visualización de Conversación Detallada). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-010 
● Identificador: RF-010 
● Nombre: Visualización de Conversación Detallada 
● Descripción: El sistema debe mostrar el historial completo de mensajes de una conversación seleccionada y actualizar el estado de lectura de los mensajes. Esta es la interfaz principal para la comunicación directa, donde el usuario lee el diálogo. ● Entrada: 
○ El usuario hace clic en el resumen de una conversación específica desde la lista (RF-009). 
● Proceso: 
○ Carga de la Conversación: Al recibir la solicitud, el sistema recupera de la base de datos todos los mensajes de ese hilo, ordenándolos 
cronológicamente (del más antiguo al más reciente). 
○ Marcar como Leído: El sistema actualiza el estado de todos los mensajes no leídos de esa conversación (para el usuario actual) a "leído". Esto, a su vez, actualizará los indicadores en RF-009 y RF-018.
● Salida: 
○ Historial de Mensajes: La interfaz muestra los mensajes en un formato de chat, distinguiendo visualmente los mensajes enviados por el usuario (alineados a la derecha) de los recibidos (alineados a la izquierda). 
○ Componente de Respuesta: La interfaz muestra un campo de texto y un botón "Enviar" para que el usuario pueda responder (cuya lógica se define en RF-011). 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Estado de Lectura: Al abrir una conversación, cualquier indicador de "mensaje no leído" asociado a ella (en RF-009 y RF-018) debe eliminarse. ○ Visualización: Los mensajes deben mostrarse en el orden en que fueron enviados. 
● Criterios de Aceptación: 
○ Al seleccionar una conversación, se carga el historial completo y correcto de mensajes. 
○ Los mensajes propios están alineados a la derecha y los del otro participante a la izquierda. 
○ Al entrar a una conversación que tenía mensajes no leídos, el indicador de "no leído" en la lista de conversaciones (RF-009) se elimina. 
○ La pantalla muestra correctamente el campo de texto y el botón "Enviar" (listos para ser usados por RF-011). 
● Dependencias: 
○ RF-009 (Visualización de la Lista de Conversaciones). 
○ RF-011 (Envío de Respuesta en Conversación). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-011 
● Identificador: RF-011 
● Nombre: Envío de Respuesta en Conversación 
● Descripción: El sistema debe permitir a un usuario enviar un nuevo mensaje de respuesta dentro de un hilo de conversación existente. 
● Entrada: 
○ El usuario se encuentra en la vista de "Conversación Detallada" (RF-010). ○ El usuario escribe un nuevo mensaje en el campo de texto de respuesta. ○ El usuario presiona el botón "Enviar". 
● Proceso: 
○ El sistema recibe el contenido del mensaje. 
○ Validación: Valida que el contenido del mensaje no esté vacío y que no exceda el límite de 1000 caracteres. 
○ Seguridad: Sanitiza el texto del mensaje para neutralizar cualquier código malicioso (prevenir ataques XSS).
○ Almacenamiento: Si las validaciones son correctas, el sistema guarda el mensaje en la base de datos, asociándolo a la conversación y al usuario remitente. 
○ Notificación: Dispara los eventos de notificación (en app y por correo) para el usuario destinatario (según RF-018 y RF-029). 
● Salida: 
○ Éxito: El nuevo mensaje enviado aparece inmediatamente en la parte inferior del historial de la conversación (actualizando la vista de RF-010). 
○ Fallo: El mensaje no se envía y se muestra un error específico: 
■ Error de vacío: "El mensaje no puede estar vacío." 
■ Error de límite: "El mensaje no puede exceder los 1000 
caracteres." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Límite de Caracteres: El texto del mensaje de respuesta no puede exceder los 1000 caracteres (consistente com RF-005). 
● Criterios de Aceptación: 
○ Un usuario puede escribir y enviar una respuesta válida, y esta aparece al final de la conversación. 
○ El sistema impide el envío de una respuesta vacía y muestra el mensaje: "El mensaje no puede estar vacío.". 
○ El sistema impide el envío de una respuesta de 1001 caracteres y muestra el mensaje: "El mensaje no puede exceder los 1000 caracteres.". 
○ El destinatario recibe las notificaciones correspondientes (RF-018, RF-029). ● Dependencias: 
○ RF-010 (Visualización de Conversación Detallada): Provee la interfaz para esta acción. 
○ RF-018 (Centro de Notificaciones). 
○ RF-029 (Configurar Preferencias de Notificación). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-012 
● Identificador: RF-012 
● Nombre: Eliminar Cuenta de Usuario 
● Descripción: El sistema debe ofrecer al usuario la opción de eliminar permanentemente su cuenta y la información personal asociada. Esta función garantiza el derecho del usuario sobre sus datos y le proporciona una vía de salida clara y definitiva de la plataforma. 
● Entrada: 
○ El usuario navega a la sección de "Configuración de Cuenta". 
○ El usuario activa la opción para "Eliminar Cuenta". 
○ Como medida de seguridad, el usuario ingresa su contraseña actual para confirmar la acción. 
● Proceso:
○ El sistema presenta la opción de eliminar cuenta dentro de una sección de configuración. 
○ Al ser activada, el sistema muestra un diálogo de advertencia claro e inequívoco con el texto: "¿Estás seguro? Esta acción es permanente y no se puede deshacer. Se eliminará toda tu información." 
○ Se solicita al usuario que ingrese su contraseña actual para poder proceder. ○ El sistema verifica que la contraseña ingresada sea correcta. Si es incorrecta, el proceso se aborta. 
○ Si la contraseña es correcta, el sistema ejecuta el procedimiento de eliminación (anonimizando o borrando la información de identificación personal del usuario). 
○ Finalmente, el sistema termina la sesión activa del usuario. 
● Salida: 
○ Éxito: La cuenta y los datos del usuario son eliminados. El usuario es redirigido a la página de inicio pública con el mensaje de confirmación final: "Tu cuenta ha sido eliminada con éxito." 
○ Fallo: Si la contraseña de confirmación es incorrecta, se muestra el mensaje de error: "Contraseña incorrecta. La eliminación ha sido cancelada." y la cuenta permanece activa. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Confirmación Obligatoria: El proceso debe incluir una confirmación explícita (diálogo de advertencia) antes de la eliminación final. 
○ Reautenticación: Es mandatorio que el usuario se reautentique con su contraseña para autorizar esta acción. 
○ Irreversibilidad: La eliminación de la cuenta es permanente. 
● Criterios de Aceptación: 
○ Un usuario puede encontrar la opción para eliminar su cuenta en la configuración. 
○ El sistema muestra el diálogo de advertencia exacto: "¿Estás seguro? Esta acción es permanente...". 
○ El proceso de eliminación no procede y muestra el mensaje "Contraseña incorrecta..." si el usuario introduce una contraseña inválida. 
○ Tras una eliminación exitosa, el usuario es deslogueado y redirigido a la página de inicio con el mensaje "Tu cuenta ha sido eliminada...". 
○ Se verifica que el usuario eliminado ya no puede iniciar sesión (falla RF-001). ○ Se verifica que el perfil del usuario eliminado ya no aparece en los resultados de búsqueda (falla RF-003). 
● Dependencias: 
○ RF-001 (Autenticación de Usuario). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-013 
● Identificador: RF-013
● Nombre: Añadir Instrumento al Perfil 
● Descripción: El sistema debe permitir al usuario añadir un instrumento específico a su perfil, seleccionándolo de una lista predefinida y asignándole un nivel de experiencia. 
● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006). 
○ El usuario selecciona un instrumento de la lista definida en el Apéndice A.1. ○ El usuario selecciona un nivel de experiencia (definido en Condición 2). ○ El usuario confirma la adición. 
● Proceso: 
○ El sistema presenta al usuario la opción de añadir un instrumento, poblando el menú desplegable con la lista del Apéndice A.1. 
○ El usuario selecciona un instrumento y un nivel de experiencia. 
○ Validación de Unicidad: El sistema comprueba que el instrumento seleccionado no exista ya en la lista del usuario. 
○ Si la validación es correcta, el sistema crea un nuevo registro en la base de datos. 
● Salida: 
○ Éxito: Se muestra el mensaje: "Instrumento añadido correctamente." ○ Fallo: Se muestra el mensaje: "Este instrumento ya está en tu perfil." ● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Datos Estructurados (Instrumentos): Los instrumentos deben 
seleccionarse de la lista estandarizada y predefinida, definida en el Apéndice A.1: Catálogo de Instrumentos. 
○ Datos Estructurados (Niveles): El nivel de experiencia debe seleccionarse de la lista predefinida: "Principiante", "Intermedio", "Avanzado". 
○ Unicidad: Un usuario no puede añadir el mismo instrumento a su perfil más de una vez. 
● Criterios de Aceptación: 
○ Un usuario puede seleccionar un instrumento del Apéndice A.1 (ej. "Guitarra") y asignarle un nivel (ej. "Intermedio"). 
○ El instrumento añadido se muestra correctamente en el perfil público (RF-004). 
○ El sistema impide que el usuario añada "Guitarra" por segunda vez y muestra el mensaje: "Este instrumento ya está en tu perfil.". 
● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-004 (Visualización de Perfil de Músico). 
○ Apéndice A.1 (Catálogo de Instrumentos). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-014 
● Identificador: RF-014
● Nombre: Eliminar Instrumento del Perfil 
● Descripción: El sistema debe permitir al usuario eliminar un instrumento que haya añadido previamente a su perfil. 
● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006). 
○ El usuario visualiza su lista de instrumentos añadidos. 
○ El usuario presiona el botón "Eliminar" asociado a un instrumento específico. ○ El usuario confirma la acción en un diálogo de advertencia. 
● Proceso: 
○ El sistema muestra la lista de instrumentos del usuario, cada uno con un botón "Eliminar". 
○ Al presionar "Eliminar", el sistema muestra un diálogo de confirmación modal con el texto: "¿Estás seguro de que deseas eliminar este instrumento de tu perfil?" y los botones "Confirmar" y "Cancelar". 
○ Si el usuario presiona "Confirmar", el sistema localiza y elimina el registro de la base de datos que asocia a ese usuario con ese instrumento. 
○ Si el usuario presiona "Cancelar", el diálogo se cierra sin realizar cambios. ● Salida: 
○ Éxito: El instrumento desaparece de la lista de instrumentos en la página de edición. El sistema muestra un mensaje de confirmación: "Instrumento eliminado correctamente." 
○ Cancelación: La interfaz vuelve a su estado anterior y el instrumento no se elimina. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Confirmación Obligatoria: El sistema no debe eliminar el instrumento sin antes obtener una confirmación explícita del usuario, dado que es una acción destructiva. 
● Criterios de Aceptación: 
○ Un usuario puede ver una opción para "Eliminar" en cada uno de los instrumentos de su lista. 
○ Al hacer clic en "Eliminar", el sistema muestra el diálogo de confirmación con el texto exacto: "¿Estás seguro...". 
○ Si el usuario confirma, el instrumento es eliminado de la base de datos y desaparece de la vista de edición. 
○ El instrumento eliminado ya no es visible en el perfil público (RF-004). ○ Si el usuario cancela, el instrumento no se elimina. 
● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-013 (Añadir Instrumento al Perfil): Debe existir un instrumento para poder eliminarlo. 
○ RF-004 (Visualización de Perfil de Músico). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-015
● Identificador: RF-015 
● Nombre: Añadir Género Musical al Perfil 
● Descripción: El sistema debe permitir al usuario añadir un género musical específico a su perfil, seleccionándolo de una lista predefinida, para expresar sus gustos y mejorar el filtrado. 
● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006). 
○ El usuario selecciona uno o más géneros de la lista definida en el Apéndice A.2. 
○ El usuario confirma la adición. 
● Proceso: 
○ El sistema presenta al usuario la opción de añadir géneros, poblando la lista con el Apéndice A.2. 
○ El usuario selecciona un género. 
○ Validación de Unicidad: El sistema comprueba que el género seleccionado no exista ya en la lista del usuario. 
○ Si la validación es correcta, el sistema crea un nuevo registro en la base de datos que asocia al usuario con el género. 
● Salida: 
○ Éxito: El nuevo género aparece en la lista de géneros del usuario en la página de edición. Se muestra un mensaje de confirmación: "Género añadido correctamente." 
○ Fallo: El género no se añade. Se muestra el mensaje de error: "Este género ya está en tu perfil." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Datos Estructurados: Los géneros deben seleccionarse de la lista estandarizada y predefinida, definida en el Apéndice A.2: Catálogo de Géneros Musicales. 
○ Unicidad: Un usuario no puede añadir el mismo género a su perfil más de una vez. 
● Criterios de Aceptación: 
○ Un usuario puede seleccionar un género del Apéndice A.2 (ej. "Rock") y añadirlo a su perfil. 
○ El género añadido se muestra correctamente en el perfil público (RF-004). ○ El sistema impide que el usuario añada "Rock" por segunda vez y muestra el mensaje: "Este género ya está en tu perfil.". 
● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-004 (Visualización de Perfil de Músico). 
○ Apéndice A.2 (Catálogo de Géneros Musicales). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-016
● Identificador: RF-016 
● Nombre: Eliminar Género Musical del Perfil 
● Descripción: El sistema debe permitir al usuario eliminar un género musical que haya añadido previamente a su perfil. 
● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006). ○ El usuario visualiza su lista de géneros musicales añadidos. 
○ El usuario presiona el botón "Eliminar" (o "X") asociado a un género específico. 
○ El usuario confirma la acción en un diálogo de advertencia. 
● Proceso: 
○ El sistema muestra la lista de géneros del usuario, cada uno con un botón "Eliminar". 
○ Al presionar "Eliminar", el sistema muestra un diálogo de confirmación modal con el texto: "¿Estás seguro de que deseas eliminar este género de tu perfil?" y los botones "Confirmar" y "Cancelar". 
○ Si el usuario presiona "Confirmar", el sistema localiza y elimina el registro de la base de datos que asocia a ese usuario con ese género. 
○ Si el usuario presiona "Cancelar", el diálogo se cierra sin realizar cambios. ● Salida: 
○ Éxito: El género desaparece de la lista de géneros en la página de edición. El sistema muestra un mensaje de confirmación: "Género eliminado correctamente." 
○ Cancelación: La interfaz vuelve a su estado anterior y el género no se elimina. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Confirmación Obligatoria: El sistema no debe eliminar el género sin antes obtener una confirmación explícita del usuario. 
● Criterios de Aceptación: 
○ Un usuario puede ver una opción para "Eliminar" en cada uno de los géneros de su lista. 
○ Al hacer clic en "Eliminar", el sistema muestra el diálogo de confirmación con el texto exacto: "¿Estás seguro...". 
○ Si el usuario confirma, el género es eliminado de la base de datos y desaparece de la vista de edición. 
○ El género eliminado ya no es visible en el perfil público (RF-004). ○ Si el usuario cancela, el género no se elimina. 
● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-015 (Añadir Género Musical al Perfil): Debe existir un género para poder eliminarlo. 
○ RF-004 (Visualización de Perfil de Músico). 
● Prioridad: Alta 
● Estado: En Revisión
Requerimiento Funcional: RF-017 
● Identificador: RF-017 
● Nombre: Configurar Disponibilidad Horaria Detallada 
● Descripción: El sistema debe permitir al usuario especificar sus horarios de disponibilidad de forma estructurada, seleccionando días de la semana y franjas horarias. Esta función es vital para resolver el problema de la coordinación de horarios, permitiendo a los usuarios filtrar búsquedas y evaluar la compatibilidad logística de manera precisa y eficiente. 
● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006). 
○ El usuario interactúa con un componente de selección de horarios (una tabla o cuadrícula). 
○ El usuario guarda sus cambios. 
● Proceso: 
○ El sistema presenta la configuración de disponibilidad actual del usuario, mostrando la cuadrícula de días y franjas horarias (definidas en Condición 1 y 2). 
○ El usuario selecciona o deselecciona las casillas correspondientes a los días y franjas horarias en las que está disponible. 
○ Al guardar los cambios del perfil, el sistema recibe esta información estructurada. 
○ El sistema almacena esta información en la base de datos, reemplazando la configuración anterior del usuario. 
● Salida: 
○ Éxito: Las selecciones del usuario se guardan. El sistema muestra el mensaje de confirmación general de la página: "Perfil actualizado 
correctamente." 
○ Visualización: La disponibilidad seleccionada se muestra de forma clara y legible en el perfil público del usuario (RF-004), (ej. "Lunes (Noche), Sábados (Tarde, Noche)"). 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Datos Estructurados (Días): La selección de días debe ser sobre la lista predefinida: "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", 
"Sábado", "Domingo". 
○ Datos Estructurados (Franjas): La selección de franjas horarias debe ser sobre la lista predefinida: "Mañana", "Tarde", "Noche". 
○ Lógica de Datos: La selección debe ser una combinación de las dos listas (ej. "Lunes-Mañana", "Lunes-Tarde", "Lunes-Noche", etc.). 
● Criterios de Aceptación: 
○ Un usuario puede seleccionar múltiples franjas horarias para cada día de la semana (ej. "Lunes (Mañana, Noche)"). 
○ La configuración de disponibilidad del usuario se guarda correctamente tras confirmar los cambios. 
○ La disponibilidad actualizada se muestra de forma clara en el perfil público del usuario (RF-004).
○ Un usuario puede modificar o borrar su disponibilidad en cualquier momento volviendo a la página de edición. 
● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-004 (Visualización de Perfil de Músico). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-018 
● Identificador: RF-018 
● Nombre: Centro de Notificaciones en la Aplicación 
● Descripción: El sistema debe proveer un componente de interfaz, como un ícono de campana, donde se listen las notificaciones recientes dirigidas al usuario. Esto centraliza las alertas de actividad y es fundamental para mantener al usuario informado y comprometido. 
● Entrada: 
○ Ocurre un evento notificable en el sistema (ej. un usuario recibe un nuevo mensaje). 
○ El usuario hace clic en el ícono de notificaciones. 
● Proceso: 
○ Cuando un evento como la recepción de un nuevo mensaje (definido en RF-011) ocurre, el sistema crea un registro de notificación en la base de datos asociado al usuario destinatario, marcado como "no leído". 
○ El sistema muestra un indicador visual (un punto rojo) sobre el ícono de notificaciones en la interfaz principal para alertar al usuario. 
○ Cuando el usuario hace clic en el ícono, el sistema recupera y muestra una lista de sus notificaciones más recientes, ordenadas cronológicamente (la más nueva primero). 
○ Al abrir el centro de notificaciones, el sistema marca todas las notificaciones visibles como "leídas" y el indicador visual del ícono desaparece. 
● Salida: 
○ Un panel o menú desplegable que lista las notificaciones. Cada elemento de la lista debe contener: 
■ Un texto descriptivo de la notificación (ej. "[Nombre del Usuario] te ha enviado un mensaje"). 
■ Una marca de tiempo relativa (ej. "hace 5 minutos"). 
■ Un enlace directo al contenido relevante (a la conversación). 
○ Un indicador visual (punto rojo) en el ícono de notificaciones cuando hay notificaciones sin leer. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Tipos de Notificación: En esta versión, los eventos que generan 
notificaciones en la app son: 
■ Recepción de un nuevo mensaje (RF-011). 
■ Recepción de una nueva referencia (RF-030).
○ Límite de Persistencia: El sistema mostrará un máximo de las 10 notificaciones más recientes en el panel desplegable. 
● Criterios de Aceptación: 
○ Al recibir un nuevo mensaje, aparece un punto rojo sobre el ícono. ○ Al hacer clic en el ícono, se despliega una lista con la notificación del nuevo mensaje en la parte superior. 
○ El texto de la notificación identifica correctamente el evento (ej. "Ana García te ha enviado un mensaje"). 
○ Hacer clic en una notificación de mensaje redirige al usuario a la 
conversación correspondiente (RF-010). 
○ Después de ver las notificaciones, el indicador visual desaparece del ícono. ○ El panel de notificaciones muestra como máximo las 10 notificaciones más recientes. 
● Dependencias: 
○ RF-011 (Envío de Respuesta en Conversación). 
○ RF-030 (Dejar una Reseña o Referencia). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-019 
● Identificador: RF-019 
● Nombre: Bloquear a otro Usuario 
● Descripción: El sistema debe permitir a un usuario (el "bloqueador") impedir que otro usuario (el "bloqueado") pueda ver su perfil o contactarlo. Esta es una función de seguridad esencial que otorga a los usuarios control sobre su privacidad y sus interacciones. 
● Entrada: 
○ El usuario A activa la opción "Bloquear usuario" desde el perfil del usuario B (RF-004) o desde una conversación con él (RF-010). 
○ El usuario A confirma su decisión en un diálogo de advertencia. 
● Proceso: 
○ El sistema presenta al usuario A la opción para bloquear al usuario B. ○ Al activarla, el sistema muestra un diálogo de confirmación modal con el texto: "¿Estás seguro de que deseas bloquear a este usuario? No podrá ver tu perfil ni contactarte." y los botones "Confirmar" y "Cancelar". 
○ Tras la confirmación, el sistema crea un registro en la base de datos que indica que el Usuario A ha bloqueado al Usuario B. 
○ El sistema aplica inmediatamente las reglas de restricción resultantes de este bloqueo. 
● Salida: 
○ Confirmación: El usuario A recibe un mensaje de confirmación: "Usuario bloqueado correctamente." 
○ Efectos del Bloqueo: 
■ El usuario bloqueado (B) ya no puede ver el perfil del usuario 
bloqueador (A).
■ El usuario bloqueador (A) ya no ve el perfil del usuario bloqueado (B) en sus búsquedas (RF-003). 
■ Ninguno de los dos usuarios puede enviar mensajes al otro. La 
conversación existente (RF-010, RF-011) se vuelve de solo lectura o se oculta. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Efecto Recíproco: El bloqueo es recíproco en sus efectos de visibilidad y comunicación. Cuando A bloquea a B, ambos se vuelven invisibles en búsquedas y la comunicación se corta para ambas partes. 
○ Reversibilidad: La acción de bloquear debe ser reversible (gestionada por RF-021). 
● Criterios de Aceptación: 
○ Un usuario A puede bloquear exitosamente a un usuario B. 
○ Al hacer clic en "Bloquear", se muestra el diálogo de confirmación con el texto exacto: "¿Estás seguro de que deseas bloquear...". 
○ Tras el bloqueo, si el usuario B intenta acceder al perfil del usuario A, recibe un error de "perfil no encontrado". 
○ Tras el bloqueo, el perfil del usuario B ya no aparece en los resultados de búsqueda del usuario A. 
○ En la conversación existente entre ambos, el campo para enviar nuevos mensajes (RF-011) aparece deshabilitado para los dos. 
● Dependencias: 
○ RF-004 (Visualización de Perfil de Músico) 
○ RF-010 (Visualización de Conversación Detallada) 
○ RF-021 (Desbloquear Usuario). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-020 
● Identificador: RF-020 
● Nombre: Visualizar Lista de Usuarios Bloqueados 
● Descripción: El sistema debe proporcionar una sección en la configuración de la cuenta donde el usuario pueda ver una lista de todos los perfiles que ha bloqueado. ● Entrada: 
○ El usuario navega a la sección de "Configuración de Cuenta". 
○ El usuario accede a la subsección de "Usuarios Bloqueados". 
● Proceso: 
○ El sistema recupera de la base de datos la lista de todos los usuarios que han sido bloqueados por el usuario actual. 
○ El sistema presenta esta lista al usuario, mostrando la información de cada usuario bloqueado. 
● Salida: 
○ Una página de configuración que muestra una lista de los usuarios bloqueados. Cada elemento de la lista debe contener:
■ Foto de perfil del usuario bloqueado. 
■ Nombre completo del usuario bloqueado. 
■ Un botón con el texto "Desbloquear" (cuya lógica se define en 
RF-021). 
○ Si no hay usuarios bloqueados, se muestra el mensaje informativo: "No has bloqueado a ningún usuario." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Privacidad: Esta lista es estrictamente privada y solo visible para el dueño de la cuenta. 
● Criterios de Aceptación: 
○ Un usuario puede navegar a la sección "Usuarios Bloqueados" y ver una lista precisa de todos los perfiles que ha bloqueado. 
○ Cada elemento de la lista muestra correctamente la foto y el nombre del usuario bloqueado. 
○ El sistema muestra el mensaje "No has bloqueado a ningún usuario." si la lista está vacía. 
○ Cada usuario en la lista tiene un botón visible de "Desbloquear". 
● Dependencias: 
○ RF-001 (Autenticación de Usuario). 
○ RF-019 (Bloquear a otro Usuario). 
○ RF-021 (Desbloquear Usuario). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-021 
● Identificador: RF-021 
● Nombre: Desbloquear Usuario 
● Descripción: El sistema debe permitir a un usuario revertir un bloqueo previamente aplicado a otro perfil, restaurando la visibilidad y la capacidad de comunicación entre ambos. 
● Entrada: 
○ El usuario se encuentra en la página de "Visualizar Lista de Usuarios Bloqueados" (RF-020). 
○ El usuario presiona el botón "Desbloquear" asociado a un usuario específico. 
○ El usuario confirma la acción en un diálogo de advertencia. 
● Proceso: 
○ Al presionar "Desbloquear", el sistema muestra un diálogo de confirmación modal con el texto: "¿Estás seguro de que deseas desbloquear a este usuario?" y los botones "Confirmar" y "Cancelar". 
○ Si el usuario presiona "Confirmar", el sistema localiza y elimina el registro de la base de datos que define el bloqueo. 
○ El sistema levanta inmediatamente todas las restricciones de visibilidad y comunicación entre los dos usuarios.
○ Si el usuario presiona "Cancelar", el diálogo se cierra sin realizar cambios. ● Salida: 
○ Éxito: El usuario desbloqueado desaparece de la "Lista de Usuarios Bloqueados" (RF-020). El sistema muestra un mensaje de confirmación: "Usuario desbloqueado correctamente." 
○ Cancelación: El diálogo se cierra y el usuario permanece en la lista de bloqueados. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Confirmación Obligatoria: La acción de desbloquear requiere una confirmación explícita. 
● Criterios de Aceptación: 
○ Un usuario puede ver un botón "Desbloquear" para cada usuario en su lista de bloqueados. 
○ Al hacer clic, el sistema muestra el diálogo de confirmación con el texto exacto: "¿Estás seguro...". 
○ Si el usuario confirma, el perfil desbloqueado desaparece de la lista de gestión. 
○ Tras el desbloqueo, el usuario puede volver a ver el perfil del otro usuario (RF-004) y este aparece en sus búsquedas (RF-003). 
○ Tras el desbloqueo, la comunicación en la conversación preexistente (RF-010, RF-011) se rehabilita. 
○ Si el usuario cancela, el usuario permanece bloqueado. 
● Dependencias: 
○ RF-020 (Visualizar Lista de Usuarios Bloqueados): Provee la interfaz para esta acción. 
○ RF-019 (Bloquear a otro Usuario): Debe existir un bloqueo para poder revertirlo. 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-022 
● Identificador: RF-022 
● Nombre: Asistente de Configuración de Perfil para Nuevos Usuarios ● Descripción: Inmediatamente después de que un nuevo usuario completa el registro, el sistema debe iniciar un asistente guiado (wizard) paso a paso para incentivar la cumplimentación de su perfil. El objetivo es guiar al usuario para que proporcione la información clave en su primera sesión. 
● Entrada: 
○ El usuario finaliza con éxito el proceso de registro (RF-002). 
○ El usuario interactúa con los distintos pasos del asistente, proporcionando datos. 
○ El usuario hace clic en los botones de navegación del asistente ("Siguiente", "Omitir"). 
● Proceso:
○ Tras un registro exitoso (RF-002), el sistema redirige automáticamente al usuario al primer paso del asistente. 
○ El asistente presenta una serie de pantallas simples y enfocadas: 
■ Paso 1: Sube tu foto de perfil. 
■ Paso 2: Añade tus instrumentos (reutiliza la lógica de RF-013). 
■ Paso 3: Selecciona tus géneros musicales (reutiliza la lógica de RF-015). 
■ Paso 4: Configura tu disponibilidad (reutiliza la lógica de RF-017). ○ En cada paso, el usuario tiene la opción de completarlo y presionar "Siguiente" o presionar un botón con el texto: "Omitir este paso". 
○ El asistente también mostrará un enlace o botón general con el texto: "Omitir todo y finalizar". 
○ La información ingresada en cada paso se guarda en el perfil del usuario. ○ Al finalizar el último paso o al presionar "Omitir todo y finalizar", el usuario es redirigido al panel principal de la aplicación. 
● Salida: 
○ Un perfil de usuario mucho más completo desde el inicio. 
○ Una transición fluida para el nuevo usuario hacia la experiencia principal de la aplicación. 
● Usuario/Rol: Músico Registrado (en su primera sesión). 
● Condiciones: 
○ Flujo Opcional: El asistente debe ser opcional. El usuario no puede ser obligado a completarlo. 
○ Ejecución Única: Este asistente solo se ejecuta una vez por usuario, inmediatamente después de su registro. 
● Criterios de Aceptación: 
○ Un nuevo usuario es redirigido al asistente de configuración después de completar su registro. 
○ El asistente presenta pasos claros y funcionales para añadir foto, 
instrumentos, géneros y disponibilidad. 
○ El usuario puede omitir un paso individual usando el botón "Omitir este paso". ○ El usuario puede salir del asistente en cualquier momento usando el botón "Omitir todo y finalizar". 
○ La información que el usuario proporciona en el asistente se guarda correctamente en su perfil. 
○ Una vez finalizado u omitido, el asistente no vuelve a aparecer en inicios de sesión posteriores. 
● Dependencias: 
○ RF-002 (Registro de Nuevo Usuario), que actúa como disparador. ○ RF-013 (Añadir Instrumento), RF-015 (Añadir Género), RF-017 (Configurar Disponibilidad), ya que el asistente reutiliza estas funcionalidades. 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-023
● Identificador: RF-023 
● Nombre: Búsqueda por Nombre de Músico 
● Descripción: El sistema debe ofrecer una barra de búsqueda simple que permita a los usuarios encontrar perfiles específicos introduciendo el nombre de un músico. Esta funcionalidad sirve como un atajo para localizar a personas conocidas. ● Entrada: 
○ El usuario introduce un texto (nombre completo o parcial) en la barra de búsqueda. 
○ El usuario ejecuta la búsqueda (presionando Enter o un botón de búsqueda). ● Proceso: 
○ El sistema recibe la cadena de texto de búsqueda. 
○ Construye una consulta a la base de datos que busca coincidencias parciales y no sensibles a mayúsculas/minúsculas en el campo de "nombre completo" de los perfiles. 
○ La consulta excluye de los resultados al propio usuario que realiza la búsqueda. 
○ El sistema formatea los perfiles encontrados para mostrarlos en la vista de resultados (la misma que RF-003), aplicando paginación si es necesario. ● Salida: 
○ Una lista de resultados paginada (idéntica en formato a la de RF-003) que muestra los perfiles de los músicos cuyo nombre coincide con el término de búsqueda. 
○ Si no se encuentran coincidencias, se muestra el mensaje informativo: "No se encontraron músicos con ese nombre." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Flexibilidad de Búsqueda: La búsqueda debe ser capaz de encontrar coincidencias parciales (ej. buscar "Luis" debe encontrar a "Luis Pérez"). ○ Sensibilidad: La búsqueda no debe ser sensible a mayúsculas y minúsculas (ej. "juan" debe encontrar a "Juan"). 
○ Ubicación: La barra de búsqueda debe estar en un lugar prominente y de fácil acceso. 
● Criterios de Aceptación: 
○ Un usuario puede encontrar a otro músico buscando por su nombre completo ("Juan Pérez"). 
○ Un usuario puede encontrar a uno o más músicos buscando por una parte de su nombre ("Juan"). 
○ La búsqueda de "juan" devuelve los mismos resultados que la búsqueda de "Juan". 
○ El sistema muestra el mensaje exacto: "No se encontraron músicos con ese nombre." cuando no hay resultados. 
○ El perfil del propio usuario no aparece en los resultados. 
● Dependencias: 
○ RF-001 (Autenticación de Usuario). 
○ RF-004 (Visualización de Perfil de Músico). 
○ RF-003 (Búsqueda y Filtrado de Músicos) - Define el formato de la lista de resultados. 
● Prioridad: Media
● Estado: En Revisión 
Requerimiento Funcional: RF-024 
● Identificador: RF-024 
● Nombre: Reportar un Perfil de Usuario 
● Descripción: El sistema debe permitir que un usuario pueda reportar el perfil de otro usuario a los administradores para su revisión. Esta función es un mecanismo de moderación comunitaria clave para identificar y gestionar perfiles que violen los términos de servicio. 
● Entrada: 
○ El usuario A (reportante) activa la opción "Reportar" desde el perfil del usuario B (reportado). 
○ El usuario A selecciona una razón para el reporte de la lista definida en el Apéndice A.3. 
○ Opcionalmente, el usuario A puede añadir un texto con detalles adicionales. ○ El usuario A envía el reporte. 
● Proceso: 
○ Al iniciar el reporte, el sistema presenta un formulario con las posibles razones (poblado desde el Apéndice A.3). 
○ El sistema valida el texto opcional (no debe exceder los 500 caracteres). ○ Una vez que el usuario envía el formulario, el sistema crea un nuevo registro de "reporte" en la base de datos (con ID reportante, ID reportado, razón, comentarios y fecha). 
○ El sistema genera una alerta o notificación dirigida exclusivamente a los administradores de la plataforma. 
● Salida: 
○ Para el reportante: Se muestra el mensaje de confirmación en pantalla: "Reporte enviado. Nuestro equipo lo revisará. Gracias por ayudarnos a mantener la comunidad segura." 
○ Para el reportado: No se produce ninguna salida. El usuario reportado no es notificado de que ha sido reportado. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Confidencialidad: El proceso de reporte es anónimo. La identidad del reportante nunca será revelada al usuario reportado. 
○ Datos Estructurados: Las razones del reporte deben seleccionarse de la lista predefinida en el Apéndice A.3: Catálogo de Razones de Reporte. ○ Límite de Texto: El campo de detalles adicionales tendrá un límite máximo de 500 caracteres. 
● Criterios de Aceptación: 
○ Un usuario puede encontrar y utilizar la función de reporte en el perfil de otro usuario. 
○ Un usuario debe seleccionar una razón obligatoria (del Apéndice A.3) para poder enviar el reporte.
○ Tras enviar el reporte, el usuario recibe el mensaje de confirmación exacto: "Reporte enviado...". 
○ El usuario reportado no recibe ninguna notificación sobre el reporte. ○ Se crea un registro completo del reporte en la base de datos, accesible para los administradores. 
○ El sistema rechaza un reporte si el texto de detalles excede los 500 caracteres. 
● Dependencias: 
○ RF-004 (Visualización de Perfil de Músico). 
○ Apéndice A.3 (Catálogo de Razones de Reporte). 
○ Un sistema de administración (no definido en estos RFs) donde los moderadores puedan ver los reportes. 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-025 
● Identificador: RF-025 
● Nombre: Añadir Muestra Multimedia al Perfil 
● Descripción: El sistema debe permitir al usuario agregar enlaces a muestras multimedia externas a su perfil. Esta función es crucial para que el músico pueda demostrar su habilidad y estilo de forma directa, ayudando a otros a evaluar la compatibilidad real. 
● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006). 
○ El usuario introduce una URL en un campo de texto designado. 
○ El usuario añade un título descriptivo para el enlace. 
○ El usuario presiona el botón "Añadir Enlace". 
● Proceso: 
○ El sistema recibe la URL y el título. 
○ Validación de Formato: Verifica que la URL sea una cadena de texto que cumpla con la sintaxis de una URL estándar (incluyendo http:// o 
https://). 
○ Validación de Dominio: El sistema verifica que la URL pertenezca a uno de los dominios permitidos (definidos en el Apéndice A.4). 
○ Validación de Límite: El sistema comprueba que el usuario no haya alcanzado el límite máximo de 5 muestras. 
○ Si todas las validaciones son correctas, el sistema guarda la URL y el título como un nuevo registro asociado al perfil del usuario. 
● Salida: 
○ Éxito: El nuevo enlace se añade a la lista de muestras en la interfaz de edición y se muestra el mensaje de confirmación: "Muestra añadida con éxito". 
○ Fallo: Se muestra un mensaje de error específico según la validación fallida: ■ Error de Formato/Dominio: "URL no válida. Solo se permiten enlaces de los sitios autorizados."
■ Error de Límite: "Has alcanzado el límite de 5 muestras." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Dominios Permitidos: El sistema solo aceptará enlaces que provengan de los dominios definidos en el Apéndice A.4: Catálogo de Dominios 
Multimedia. 
○ Límite de Muestras: Un usuario no podrá añadir más de 5 muestras multimedia a su perfil. 
○ Contenido del Apéndice A.4: Para el MVP, este catálogo contendrá: youtube.com, youtu.be, soundcloud.com. 
● Criterios de Aceptación: 
○ Un usuario puede añadir exitosamente un enlace de youtube.com a su perfil. 
○ Un usuario puede añadir exitosamente un enlace de soundcloud.com a su perfil. 
○ El sistema rechaza un enlace de vimeo.com y muestra el mensaje: "URL no válida...". 
○ Un usuario con 5 muestras en su perfil no puede añadir una sexta y ve el mensaje: "Has alcanzado el límite de 5 muestras.". 
○ El enlace añadido se muestra correctamente en el perfil público del usuario (RF-004). 
● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-004 (Visualización de Perfil de Músico). 
○ Apéndice A.4 (Catálogo de Dominios Multimedia). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-026 
● Identificador: RF-026 
● Nombre: Eliminar Muestra Multimedia del Perfil 
● Descripción: El sistema debe permitir al usuario eliminar de forma permanente una muestra multimedia (enlace de YouTube o SoundCloud) que haya añadido previamente a su perfil. Esto le da al usuario control total sobre el contenido que decide mostrar. 
● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006), viendo su lista de muestras multimedia añadidas. 
○ El usuario presiona el botón "Eliminar" asociado a una muestra multimedia específica. 
○ El usuario confirma la acción en un diálogo de advertencia. 
● Proceso: 
○ El sistema muestra la lista de muestras multimedia, cada una con su botón "Eliminar".
○ Al presionar "Eliminar", el sistema muestra un diálogo de confirmación modal con el texto: "¿Estás seguro de que deseas eliminar esta muestra?" y los botones "Confirmar" y "Cancelar". 
○ Si el usuario presiona "Confirmar", el sistema identifica y elimina el registro de esa muestra de la base de datos. 
○ Si el usuario presiona "Cancelar", el diálogo se cierra y no se realiza ninguna acción. 
● Salida: 
○ Éxito: La muestra multimedia desaparece de la lista en la interfaz de edición. El sistema muestra el mensaje: "Muestra eliminada correctamente." ○ Cancelación: El diálogo se cierra. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Confirmación Obligatoria: El sistema no debe eliminar la muestra sin antes obtener una confirmación explícita del usuario. 
○ Irreversibilidad: La acción de eliminar la muestra es permanente. ● Criterios de Aceptación: 
○ Un usuario puede ver una opción para "Eliminar" en cada una de las muestras añadidas a su perfil. 
○ Al hacer clic, el sistema muestra el diálogo de confirmación con el texto exacto: "¿Estás seguro...". 
○ Si el usuario confirma, la muestra es eliminada de la base de datos y desaparece de la vista de edición. 
○ La muestra eliminada ya no es visible en el perfil público (RF-004). ○ Si el usuario cancela, la muestra no se elimina. 
● Dependencias: 
○ RF-025 (Añadir Muestra Multimedia al Perfil): Debe existir una muestra para poder eliminarla. 
○ RF-006 (Editar Información del Perfil). 
○ RF-004 (Visualización de Perfil de Músico). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-027 
● Identificador: RF-027 
● Nombre: Establecer Objetivos de Colaboración en el Perfil 
● Descripción: El sistema debe permitir al usuario seleccionar de una lista predefinida cuáles son sus objetivos principales al buscar otros músicos. Esta función es fundamental para filtrar por nivel de seriedad y tipo de colaboración, previniendo la frustración de conectar con personas que tienen metas incompatibles. ● Entrada: 
○ El usuario se encuentra en la página de "Editar Perfil" (RF-006). 
○ El usuario interactúa con una sección de "Mis Objetivos". 
○ El usuario selecciona una o más opciones de la lista definida en el Apéndice A.5.
○ El usuario guarda los cambios. 
● Proceso: 
○ El sistema presenta la lista de objetivos (poblada desde el Apéndice A.5) como una serie de casillas de verificación (checkboxes). 
○ El usuario selecciona las opciones que aplican a su caso. 
○ Al guardar los cambios del perfil (RF-006), el sistema recibe las selecciones del usuario. 
○ El sistema almacena estas selecciones como registros asociados al perfil del usuario en la base de datos. 
● Salida: 
○ Éxito: Las selecciones del usuario se guardan. El sistema muestra el mensaje de confirmación general de la página: "Perfil actualizado 
correctamente." 
○ Visualización: Los objetivos seleccionados se muestran de forma clara y prominente en el perfil público del usuario (RF-004). 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Datos Estructurados: Las opciones de objetivos deben ser seleccionadas de la lista predefinida en el Apéndice A.5: Catálogo de Objetivos de Colaboración. 
○ Contenido del Apéndice A.5: Para el MVP, este catálogo contendrá: ■ "Formar una banda / proyecto serio" 
■ "Tocar casualmente (hobby)" 
■ "Colaborar en grabaciones" 
■ "Encontrar músicos para eventos / tocadas" 
○ Visibilidad: Los objetivos seleccionados son un componente visible en el perfil público (RF-004). 
● Criterios de Aceptación: 
○ Un usuario puede seleccionar una o más opciones de la lista de objetivos (del Apéndice A.5) en la página de edición de su perfil. 
○ Las selecciones del usuario se guardan correctamente en la base de datos. ○ Los objetivos guardados se muestran correctamente en el perfil público del usuario (RF-004). 
○ Un usuario puede modificar sus objetivos seleccionados en cualquier momento volviendo a la página de edición. 
● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-004 (Visualización de Perfil de Músico). 
○ Apéndice A.5 (Catálogo de Objetivos de Colaboración). 
● Prioridad: Crítica 
● Estado: En Revisión 
Requerimiento Funcional: RF-028 
● Identificador: RF-028 
● Nombre: Filtrar Búsqueda por Objetivos de Colaboración
● Descripción: El sistema debe ampliar la funcionalidad de búsqueda (RF-003) para incluir un nuevo filtro basado en los "Objetivos de Colaboración". Esto permite a los usuarios afinar sus búsquedas para encontrar únicamente a músicos que tengan un nivel de seriedad y unas metas compatibles con las suyas. 
● Entrada: 
○ El usuario se encuentra en la página de "Búsqueda y Filtrado de Músicos" (RF-003). 
○ El usuario interactúa con un nuevo componente de filtro llamado "Objetivos de Colaboración". 
○ El usuario selecciona una o más de las opciones de objetivos (listadas en el Apéndice A.5). 
● Proceso: 
○ El sistema presenta el nuevo filtro "Objetivos de Colaboración", poblándolo con las opciones del Apéndice A.5. 
○ El usuario aplica sus filtros deseados, incluyendo uno o más objetivos. ○ El sistema construye la consulta de búsqueda (basada en RF-003) y le añade la nueva condición. 
○ La lógica de la consulta buscará perfiles que cumplan con todos los filtros de Instrumento, Género, etc. Y que tengan en su perfil al menos uno de los objetivos seleccionados por el usuario. 
● Salida: 
○ Una lista de resultados de búsqueda (idéntica en formato a la de RF-003) que ahora solo contiene perfiles de músicos que, además de cumplir los otros filtros, coinciden con los objetivos de colaboración seleccionados. ● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Fuente de Datos: El filtro debe utilizar la lista exacta de objetivos definida en el Apéndice A.5. 
○ Lógica de Filtro: Si el usuario selecciona múltiples objetivos en el filtro (ej. "Tocar casualmente" Y "Colaborar en grabaciones"), el sistema aplicará una lógica O (OR) para ese campo, devolviendo usuarios que busquen cualquiera de esas dos cosas. 
● Criterios de Aceptación: 
○ El filtro "Objetivos de Colaboración" es visible en la página de búsqueda y contiene las opciones correctas del Apéndice A.5. 
○ Un usuario puede realizar una búsqueda combinando un instrumento con un objetivo (ej. "Guitarrista" + "Tocar casualmente (hobby)") y obtiene resultados precisos. 
○ Un usuario puede buscar seleccionando solo un objetivo (ej. "Formar una banda / proyecto serio") y obtiene todos los perfiles con ese objetivo. ○ Se verifica que la lógica "O" (Condición 2) funciona correctamente. ● Dependencias: 
○ RF-003 (Búsqueda y Filtrado de Músicos): Esta función es una extensión directa de RF-003. 
○ RF-027 (Establecer Objetivos de Colaboración en el Perfil): Depende de que los usuarios ya tengan estos datos guardados. 
○ Apéndice A.5 (Catálogo de Objetivos de Colaboración). 
● Prioridad: Crítica
● Estado: En Revisión 
Requerimiento Funcional: RF-029 
● Identificador: RF-029 
● Nombre: Configurar Preferencias de Notificación por Correo 
● Descripción: El sistema debe proporcionar una sección en la configuración de la cuenta donde el usuario pueda habilitar o deshabilitar los diferentes tipos de correos electrónicos transaccionales que envía la plataforma. 
● Entrada: 
○ El usuario navega a la sección de "Configuración de Cuenta" y luego a "Notificaciones". 
○ El usuario interactúa con interruptores (toggles) para las siguientes opciones predefinidas por el sistema: 
1. "Nuevos Mensajes" (Alerta de un nuevo mensaje en su bandeja de entrada) 
2. "Alertas de Seguridad" (Confirmación de un cambio de contraseña) ○ El usuario guarda sus preferencias. 
● Proceso: 
○ El sistema presenta la página "Preferencias de Notificación" mostrando los toggles para "Nuevos Mensajes" y "Alertas de Seguridad" con el estado actual. 
○ El usuario modifica las selecciones. 
○ Al guardar, el sistema actualiza la configuración del usuario en la base de datos (ej. notificar_nuevo_mensaje = false). 
○ Antes de enviar cualquier correo, el sistema consulta estas preferencias para verificar si el usuario ha autorizado ese tipo de envío. 
● Salida: 
○ Éxito: Se muestra un mensaje de confirmación: "Preferencias de notificación actualizadas." 
○ Comportamiento del Sistema: El sistema de envío de correos ahora respeta las nuevas preferencias del usuario. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Excepciones: Los correos críticos para la funcionalidad de la cuenta, como el enlace de recuperación de contraseña (desencadenado por RF-008), no son gestionables y se enviarán siempre. 
● Criterios de Aceptación: 
○ Un usuario puede navegar a la página y ver los toggles para "Nuevos Mensajes" y "Alertas de Seguridad". 
○ Un usuario puede desactivar la notificación por correo de "Nuevos Mensajes". 
○ Después de desactivarla, si recibe un nuevo mensaje, el sistema no debe enviarle un correo. 
○ Un usuario puede reactivar la notificación de "Nuevos Mensajes".
○ Se verifica que el correo de "Recuperación de Contraseña" (RF-008) se envía siempre, independientemente de esta configuración. 
● Dependencias: 
○ RF-001 (Autenticación de Usuario) 
○ RF-005, RF-011 (Sistema de Mensajería) 
○ RF-007, RF-008 (Gestión de Contraseña) 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-030 
● Identificador: RF-030 
● Nombre: Dejar una Reseña o Referencia a otro Músico 
● Descripción: El sistema debe permitir a un usuario escribir una breve referencia o reseña pública sobre otro músico con el que haya interactuado. Esta función de "prueba social" es vital para construir un sistema de reputación que ayude a los 
miembros a evaluar la seriedad y fiabilidad de un posible colaborador. ● Entrada: 
○ El Usuario A (autor) navega al perfil público del Usuario B (receptor) (RF-004). 
○ El Usuario A presiona el botón "Dejar Referencia". 
○ El Usuario A escribe un texto en un campo designado. 
○ El Usuario A presiona el botón "Enviar Referencia". 
● Proceso: 
○ El sistema valida que el Usuario A y el Usuario B hayan intercambiado al menos un mensaje (Prerrequisito de Condición 1, usando RF-010/RF-011). ○ Al enviar, el sistema valida el texto de la referencia: comprueba que no esté vacío y que no exceda el límite de 300 caracteres (Condición 2). 
○ Si las validaciones son correctas, el sistema guarda la referencia en la base de datos, asociándola al autor y al receptor, marcándola con un estado de "Pendiente de Aprobación". 
○ El sistema genera una notificación en la aplicación (RF-018) para el Usuario B. 
● Salida: 
○ Éxito (para el Autor): Se muestra el mensaje: "Referencia enviada. Será visible públicamente una vez que [Nombre de Usuario B] la apruebe." ○ Éxito (para el Receptor): El Usuario B recibe una notificación en su centro de notificaciones (RF-018). 
○ Fallo: Se muestra un mensaje de error específico: 
■ Error de vacío: "La referencia no puede estar vacía." 
■ Error de límite: "La referencia no puede exceder los 300 
caracteres." 
● Usuario/Rol: Músico Registrado. 
● Condiciones:
○ Prerrequisito de Interacción: Un usuario solo puede dejar una referencia a otro si previamente han tenido una conversación (intercambiado al menos un mensaje). 
○ Límite de Caracteres: El texto de la referencia no puede exceder los 300 caracteres. 
○ Sistema de Aprobación: Las referencias deben ser aprobadas por el usuario que las recibe antes de ser visibles en su perfil público (gestionado por RF-032). 
● Criterios de Aceptación: 
○ El botón "Dejar Referencia" no es visible en el perfil de un usuario con el que no se ha tenido una conversación. 
○ El botón "Dejar Referencia" es visible en el perfil de un usuario con el que sí se ha tenido una conversación. 
○ Un usuario puede enviar una referencia válida (no vacía y con 300 caracteres o menos). 
○ El sistema rechaza una referencia vacía y muestra el mensaje: "La referencia no puede estar vacía.". 
○ El sistema rechaza una referencia de 301 caracteres y muestra el mensaje: "La referencia no puede exceder los 300 caracteres.". 
○ El receptor (Usuario B) recibe una notificación en la app (RF-018). ○ La referencia enviada no es visible públicamente hasta ser aprobada (RF-032). 
● Dependencias: 
○ RF-004 (Visualización de Perfil de Músico) 
○ RF-010 / RF-011 (Sistema de Mensajería) 
○ RF-018 (Centro de Notificaciones en la Aplicación) 
○ RF-032 (Aprobar Referencia Recibida). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-031 
● Identificador: RF-031 
● Nombre: Visualizar Lista de Referencias Recibidas 
● Descripción: El sistema debe proporcionar una interfaz privada donde el usuario pueda ver todas las referencias que ha recibido, organizadas por su estado (Pendiente o Aprobada). 
● Entrada: 
○ El usuario navega a una sección de "Mis Referencias" (ej. desde su perfil o configuración). 
○ O, el usuario hace clic en una notificación de nueva referencia (generada por RF-030). 
● Proceso: 
○ El sistema recupera de la base de datos todas las referencias donde el usuario actual es el "receptor". 
○ El sistema organiza estas referencias en dos listas separadas:
1. Lista 1: "Pendientes de Revisión" 
2. Lista 2: "Aprobadas" 
○ El sistema presenta ambas listas al usuario. 
● Salida: 
○ Una interfaz que muestra dos secciones: 
1. "Pendientes de Revisión": Muestra una lista de referencias. Cada una debe mostrar el nombre del autor, el texto de la referencia, y dos botones: "Aprobar" (cuya lógica se define en RF-032) y "Ocultar" 
(cuya lógica se define en RF-033). 
2. "Aprobadas": Muestra una lista de las referencias que ya son 
públicas en el perfil. 
○ Si no hay referencias en una lista, se muestra un mensaje: "No tienes referencias pendientes." o "Aún no tienes referencias aprobadas." ● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Privacidad: Esta página es 100% privada y solo visible para el dueño de la cuenta. 
○ Visibilidad por Defecto: Las referencias en la lista "Pendientes de Revisión" no son visibles en el perfil público (RF-004). 
● Criterios de Aceptación: 
○ Un usuario puede navegar a la página y ver las dos secciones "Pendientes de Revisión" y "Aprobadas". 
○ Una nueva referencia enviada (desde RF-030) aparece correctamente en la lista "Pendientes de Revisión". 
○ Cada referencia en la lista "Pendientes" muestra un botón "Aprobar" y un botón "Ocultar". 
○ El sistema muestra el mensaje "No tienes referencias pendientes." si la lista está vacía. 
● Dependencias: 
○ RF-030 (Dejar una Reseña o Referencia): Es la función que genera las referencias a gestionar. 
○ RF-018 (Centro de Notificaciones): Alerta al usuario sobre nuevas referencias pendientes. 
○ RF-032 (Aprobar Referencia Recibida). 
○ RF-033 (Ocultar Referencia Recibida). 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-032 
● Identificador: RF-032 
● Nombre: Aprobar Referencia Recibida 
● Descripción: El sistema debe permitir al usuario aprobar una referencia "pendiente" que ha recibido, haciéndola visible públicamente en su perfil. 
● Entrada:
○ El usuario se encuentra en la página "Visualizar Lista de Referencias Recibidas" (RF-031). 
○ El usuario presiona el botón "Aprobar" para una referencia específica en la lista "Pendientes de Revisión". 
● Proceso: 
○ El sistema identifica la referencia específica que el usuario desea aprobar. ○ El sistema actualiza el estado de esa referencia en la base de datos, cambiándolo de "Pendiente" a "Aprobada". 
○ La interfaz (definida en RF-031) se actualiza: la referencia desaparece de la lista "Pendientes de Revisión" y se mueve a la lista "Aprobadas". 
● Salida: 
○ Éxito: La referencia es marcada como "Aprobada" y se vuelve visible en el perfil público del usuario (RF-004). El sistema muestra un mensaje de confirmación: "Referencia aprobada y publicada en tu perfil." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Visibilidad Pública: Solo las referencias con estado "Aprobada" son visibles en el perfil público (RF-004). 
● Criterios de Aceptación: 
○ Un usuario puede hacer clic en el botón "Aprobar" de una referencia pendiente. 
○ Tras la aprobación, la referencia desaparece de la lista "Pendientes" y aparece en la lista "Aprobadas". 
○ Tras la aprobación, se verifica que la referencia es ahora visible en el perfil público del usuario (RF-004). 
○ El sistema muestra el mensaje de éxito: "Referencia aprobada y publicada en tu perfil.". 
● Dependencias: 
○ RF-031 (Visualizar Lista de Referencias Recibidas): Provee la interfaz para esta acción. 
○ RF-004 (Visualización de Perfil de Músico): Es donde se muestra el resultado público. 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-033 
● Identificador: RF-033 
● Nombre: Ocultar Referencia Recibida 
● Descripción: El sistema debe permitir al usuario ocultar permanentemente una referencia "pendiente" que ha recibido, asegurando que nunca se haga pública en su perfil. 
● Entrada: 
○ El usuario se encuentra en la página "Visualizar Lista de Referencias Recibidas" (RF-031).
○ El usuario presiona el botón "Ocultar" para una referencia específica en la lista "Pendientes de Revisión". 
● Proceso: 
○ El sistema identifica la referencia específica que el usuario desea ocultar. ○ El sistema actualiza el estado de esa referencia en la base de datos, cambiándolo de "Pendiente" a "Oculta". 
○ La interfaz (definida en RF-031) se actualiza: la referencia desaparece de la lista "Pendientes de Revisión". 
● Salida: 
○ Éxito: La referencia es marcada como "Oculta" y no es (ni será) visible en el perfil público del usuario. El sistema muestra un mensaje de confirmación: "Referencia ocultada permanentemente." 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Permanencia: Una referencia que ha sido marcada como "Oculta" no puede ser "Aprobada" posteriormente. La acción es irreversible. 
○ Privacidad: Las referencias "Ocultas" no son visibles para ningún usuario, ni siquiera para el autor que la escribió. 
● Criterios de Aceptación: 
○ Un usuario puede hacer clic en el botón "Ocultar" de una referencia pendiente. 
○ Tras la acción, la referencia desaparece de la lista "Pendientes de Revisión". ○ Se verifica que la referencia oculta no es visible en el perfil público del usuario (RF-004). 
○ El sistema muestra el mensaje de éxito: "Referencia ocultada 
permanentemente.". 
● Dependencias: 
○ RF-031 (Visualizar Lista de Referencias Recibidas): Provee la interfaz para esta acción. 
○ RF-004 (Visualización de Perfil de Músico): Para verificar que la referencia no se muestra públicamente. 
● Prioridad: Media 
● Estado: En Revisión 
Requerimiento Funcional: RF-034 
● Identificador: RF-034 
● Nombre: Establecer Estado de Disponibilidad del Perfil 
● Descripción: El sistema debe permitir al usuario establecer un estado de disponibilidad general, indicando si está activamente buscando colaboraciones o no. Esta función es crucial para gestionar las expectativas de otros músicos y reducir los mensajes a usuarios no activos. 
● Entrada: 
○ El usuario navega a la página de "Editar Perfil" (RF-006). 
○ El usuario interactúa con una opción para seleccionar su estado de disponibilidad.
○ El usuario guarda el cambio. 
● Proceso: 
○ El sistema presenta la configuración de "Estado de Disponibilidad" como una selección entre dos opciones predefinidas (definidas en Condición 1). ○ El sistema muestra la selección actual del usuario. 
○ El usuario selecciona una de las opciones. 
○ Al guardar, el sistema actualiza un campo en el registro del perfil del usuario en la base de datos con el nuevo estado. 
● Salida: 
○ Éxito: El estado del usuario se actualiza. Se muestra el mensaje: "Tu estado de disponibilidad ha sido actualizado." 
○ Visualización: El estado seleccionado se muestra de forma prominente en el perfil público (RF-004) como una insignia o etiqueta de texto. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Estados Predefinidos: Las únicas dos opciones de estado disponibles serán: 
■ "Buscando colaboración" 
■ "No disponible temporalmente" 
○ Valor por Defecto: Todos los nuevos usuarios (creados por RF-002) tendrán el estado "Buscando colaboración" asignado por defecto. 
○ Visibilidad: El estado debe ser un elemento visible en el resumen del perfil (en la lista de búsqueda RF-003) y en el perfil completo (RF-004). 
● Criterios de Aceptación: 
○ Un nuevo usuario tiene por defecto el estado "Buscando colaboración" en su perfil. 
○ Un usuario puede cambiar su estado a "No disponible temporalmente". ○ El nuevo estado "No disponible temporalmente" es visible para otros usuarios en su perfil público. 
○ El usuario puede volver a cambiar su estado a "Buscando colaboración". ● Dependencias: 
○ RF-006 (Editar Información del Perfil). 
○ RF-004 (Visualización de Perfil de Músico). 
○ RF-003 (Búsqueda y Filtrado de Músicos). 
○ RF-035 (Filtrar Búsqueda por Estado de Disponibilidad). 
● Prioridad: Alta 
● Estado: En Revisión 
Requerimiento Funcional: RF-035 
● Identificador: RF-035 
● Nombre: Filtrar Búsqueda por Estado de Disponibilidad 
● Descripción: El sistema debe ampliar la funcionalidad de búsqueda (RF-003) para incluir un filtro basado en el "Estado de Disponibilidad" (definido en RF-034). El objetivo es que, por defecto, los usuarios solo vean a otros músicos que están activamente buscando colaborar.
● Entrada: 
○ El usuario se encuentra en la página de "Búsqueda y Filtrado de Músicos" (RF-003). 
○ El sistema presenta un filtro, que consiste en un interruptor (toggle) o casilla de verificación (checkbox) con la etiqueta: "Mostrar solo músicos buscando colaboración". 
○ El usuario (opcionalmente) interactúa con este interruptor para cambiar su estado. 
● Proceso: 
○ El sistema muestra el nuevo filtro "Mostrar solo músicos buscando colaboración" en la interfaz de búsqueda. 
○ De acuerdo con la Condición 1, este filtro debe estar activado por defecto en cada nueva sesión de búsqueda. 
○ Si el filtro está activado, el sistema añade una condición a la consulta de búsqueda para que solo devuelva perfiles cuyo estado sea "Buscando colaboración". 
○ Si el usuario desactiva el filtro, esta condición se omite, y la búsqueda devolverá perfiles sin importar su estado de disponibilidad. 
● Salida: 
○ Una lista de resultados de búsqueda (formato idéntico a RF-003) que, por defecto, solo muestra músicos que están activamente "Buscando 
colaboración". 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Activado por Defecto: El filtro "Mostrar solo músicos buscando colaboración" debe estar SIEMPRE activado por defecto al cargar la página de búsqueda. 
○ Lógica del Filtro: El filtro actúa como un interruptor booleano que añade o quita la condición de estado ='Buscando colaboración' de la consulta. ● Criterios de Aceptación: 
○ Al cargar la página de búsqueda, el filtro "Mostrar solo músicos buscando colaboración" es visible y está en estado "Activado". 
○ Al ejecutar una búsqueda con la configuración por defecto, ningún perfil con el estado "No disponible temporalmente" (definido en RF-034) aparece en los resultados. 
○ Un usuario puede desactivar el filtro. 
○ Al ejecutar una búsqueda con el filtro desactivado, los perfiles "No disponible temporalmente" sí aparecen en los resultados. 
● Dependencias: 
○ RF-003 (Búsqueda y Filtrado de Músicos): Esta función es una extensión de RF-003. 
○ RF-034 (Establecer Estado de Disponibilidad del Perfil): Depende de que los usuarios ya tengan estos datos guardados. 
● Prioridad: Alta 
● Estado: En Revisión
Requerimiento Funcional: RF-036 
● Identificador: RF-036 
● Nombre: Previsualizar mi Perfil Público 
● Descripción: El sistema debe proporcionar una opción para que el usuario pueda ver su propio perfil exactamente como lo ven los demás músicos. Esta función de "vista previa" es esencial para que el usuario pueda confirmar que toda su información se muestra correcta y atractivamente al público. 
● Entrada: 
○ El usuario se encuentra en su panel de control o en la página "Editar Perfil" (RF-006). 
○ El usuario presiona un botón o enlace con el texto: "Ver mi perfil público". ● Proceso: 
○ El sistema recibe la solicitud de previsualización. 
○ El sistema carga la plantilla de visualización de perfil (la misma que se usa en RF-004). 
○ Puebla la plantilla con toda la información pública del usuario actual (foto, bio, instrumentos, géneros, disponibilidad, muestras multimedia, referencias aprobadas, estado). 
○ El sistema oculta o deshabilita todos los botones de acción que un usuario vería en el perfil de otra persona. 
● Salida: 
○ Se renderiza la página de perfil público del usuario en un modo de solo lectura, idéntica a como la vería otro miembro de la comunidad. 
● Usuario/Rol: Músico Registrado. 
● Condiciones: 
○ Fidelidad de Vista: La previsualización debe ser 100% idéntica en diseño y contenido a la vista de perfil de RF-004. 
○ Ocultar Auto-Acciones: Los botones para las siguientes acciones no deben ser visibles: 
■ "Contactar" (definido en RF-005) 
■ "Dejar Referencia" (definido en RF-030) 
■ "Bloquear" (definido en RF-019) 
■ "Reportar" (definido en RF-024) 
● Criterios de Aceptación: 
○ Un usuario puede encontrar y hacer clic en el botón "Ver mi perfil público". ○ Al hacer clic, se carga su perfil público. 
○ El perfil muestra correctamente las referencias aprobadas (desde RF-032). ○ El perfil muestra correctamente las muestras multimedia añadidas (desde RF-025). 
○ El perfil muestra correctamente el estado de disponibilidad (desde RF-034). ○ Se verifica que el botón "Contactar" no está visible. 
○ Se verifica que el botón "Dejar Referencia" no está visible. 
○ Se verifica que el botón "Reportar" no está visible. 
○ Se verifica que el botón "Bloquear" no está visible. 
● Dependencias: 
○ RF-004 (Visualización de Perfil de Músico): Esta función reutiliza la plantilla de RF-004.
○ RF-006 (Editar Información del Perfil): Es el lugar lógico desde donde se accederá. 
○ RF-025, RF-032, RF-034 (y todos los demás RFs que proveen datos al perfil). 
● Prioridad: Baja 
● Estado: En Revisión