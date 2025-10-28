CREATE TABLE Usuarios (
    id_usuario INT PRIMARY KEY AUTO_INCREMENT,
    correo_electronico VARCHAR(255) UNIQUE NOT NULL,
    contraseña VARCHAR(255) NOT NULL,
    nombre_completo VARCHAR(255) NOT NULL,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    fecha_ultimo_acceso DATETIME,
    estado_cuenta ENUM('activo', 'suspendido', 'eliminado') DEFAULT 'activo'
);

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

CREATE TABLE Instrumentos (
    id_instrumento INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL,
    categoria VARCHAR(100)
);

CREATE TABLE Perfil_Instrumentos (
    id_perfil INT NOT NULL,
    id_instrumento INT NOT NULL,
    PRIMARY KEY (id_perfil, id_instrumento),
    FOREIGN KEY (id_perfil) REFERENCES Perfiles(id_perfil) ON DELETE CASCADE,
    FOREIGN KEY (id_instrumento) REFERENCES Instrumentos(id_instrumento) ON DELETE CASCADE
);

CREATE TABLE Generos (
    id_genero INT PRIMARY KEY AUTO_INCREMENT,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE Perfil_Generos (
    id_perfil INT NOT NULL,
    id_genero INT NOT NULL,
    PRIMARY KEY (id_perfil, id_genero),
    FOREIGN KEY (id_perfil) REFERENCES Perfiles(id_perfil) ON DELETE CASCADE,
    FOREIGN KEY (id_genero) REFERENCES Generos(id_genero) ON DELETE CASCADE
);

CREATE TABLE Muestras_Multimedia (
    id_muestra INT PRIMARY KEY AUTO_INCREMENT,
    id_perfil INT NOT NULL,
    tipo ENUM('audio','video') NOT NULL,
    ruta_archivo VARCHAR(500) NOT NULL,
    fecha_subida DATETIME DEFAULT CURRENT_TIMESTAMP,
    descripcion TEXT,
    FOREIGN KEY (id_perfil) REFERENCES Perfiles(id_perfil) ON DELETE CASCADE
);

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

CREATE TABLE Referencias (
    id_referencia INT PRIMARY KEY AUTO_INCREMENT,
    id_autor INT NOT NULL,
    id_referenciado INT NOT NULL,
    calificacion INT CHECK (calificacion BETWEEN 1 AND 5),
    comentario TEXT,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_autor) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_referenciado) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE
);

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

CREATE TABLE Participaciones_Eventos (
    id_evento INT NOT NULL,
    id_usuario INT NOT NULL,
    estado_participacion ENUM('confirmado','interesado','invitado','rechazado') DEFAULT 'interesado',
    PRIMARY KEY (id_evento, id_usuario),
    FOREIGN KEY (id_evento) REFERENCES Eventos(id_evento) ON DELETE CASCADE,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE
);

CREATE TABLE Bloqueos (
    id_bloqueo INT PRIMARY KEY AUTO_INCREMENT,
    id_bloqueador INT NOT NULL,
    id_bloqueado INT NOT NULL,
    fecha_bloqueo DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_bloqueador) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_bloqueado) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE
);

CREATE TABLE Reportes (
    id_reporte INT PRIMARY KEY AUTO_INCREMENT,
    id_reportante INT NOT NULL,
    id_reportado INT NOT NULL,
    motivo VARCHAR(255),
    descripcion_adicional TEXT,
    fecha_reporte DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_reportante) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE,
    FOREIGN KEY (id_reportado) REFERENCES Usuarios(id_usuario) ON DELETE CASCADE
);