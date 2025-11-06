const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.MYSQLHOST,
  user: process.env.MYSQLUSER,
  password: process.env.MYSQLPASSWORD,
  database: process.env.MYSQLDATABASE,
  port: process.env.MYSQLPORT,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  // Habilitamos keep-alive para evitar que el proxy de Railway cierre
  // las conexiones por inactividad.
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000, // 10 segundos

  // Solución para el error 'self-signed certificate'.
  // Esto asegura que la conexión esté cifrada pero deshabilita la verificación del certificado.
  ssl: { rejectUnauthorized: false }
});

module.exports = pool.promise();