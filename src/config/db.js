const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  port: process.env.MYSQLPORT,
  waitForConnections: true,
  connectionLimit: 10,
  connectTimeout: 20000, // 20 segundos para la conexión inicial
  queueLimit: 0,
  // Habilitamos keep-alive para evitar que el proxy de Railway cierre
  // las conexiones por inactividad.
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000, // 10 segundos

  // Solución para el error 'self-signed certificate'.
  // Esto asegura que la conexión esté cifrada pero deshabilita la verificación del certificado.
  ssl: { rejectUnauthorized: false }
});

// Manejador de errores para el pool. Esto evita que la aplicación crashee
// por errores de conexión perdidos y ayuda a la recuperación.
pool.on('error', (err) => {
  console.error('❌ Error en el pool de la base de datos:', err);
});

module.exports = pool.promise();