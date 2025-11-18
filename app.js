const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const db = require('./src/config/db'); // Importamos la configuración de la BD

const app = express();

// Configuración de CORS para producción
// En producción, solo permitimos la URL del frontend. Para desarrollo, puedes añadir localhost.
const whiteList = [
  process.env.FRONTEND_URL,
  'https://jamconnect-admins-7cix.onrender.com' // Añade la URL de tu API
].concat(process.env.NODE_ENV === 'development' ? ['http://localhost:3000'] : []);
const corsOptions = {
  origin: (origin, callback) => {
    // Permitir peticiones sin 'origin' (como Postman o peticiones del mismo servidor)
    // y peticiones desde los dominios en la whitelist.
    if (!origin || whiteList.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('No permitido por CORS'));
    }
  }
};
app.use(cors(corsOptions));
app.use(express.json());

// Servir archivos estáticos desde la carpeta 'src/public'
app.use(express.static(path.join(__dirname, 'src/public')));

// --- Configuración de Swagger ---
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'JamConnect Admin API',
      version: '1.0.0',
      description: 'Documentación de la API para el panel de administración de JamConnect',
    },
    servers: [
      {
    url: '/',
        description: 'Servidor de Desarrollo'
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        }
      }
    },
    security: [{ bearerAuth: [] }],
  },
  // Apunta a los archivos donde se documentarán los endpoints
  apis: ['./src/routes/*.js'], 
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Middleware para proteger rutas del frontend
const { protect } = require('./src/middlewares/auth');

// Rutas de la API
const apiRouter = require('./src/routes'); // Importador central de rutas
app.use('/api', apiRouter);

// Middleware de manejo de errores (debe ir después de las rutas)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('¡Algo salió mal!');
});

// Redirigir la ruta raíz a la página de login
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'login.html'));
});

// Proteger la ruta del dashboard
app.get('/dashboard.html', protect, (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'dashboard.html'));
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Hacemos una consulta simple para verificar la conexión a la BD al iniciar
    await db.query('SELECT 1');
    console.log('✅ ¡Conexión con la base de datos establecida correctamente!');
  } catch (error) {
    console.warn('⚠️  No se pudo conectar a la base de datos. El servidor iniciará de todos modos para ver las páginas estáticas.');
    console.warn('   Las funcionalidades que requieren base de datos no funcionarán.');
  }
  
  // Iniciar el servidor independientemente de la conexión a la BD
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
    console.log(`📱 Landing page: http://localhost:${PORT}/`);
    console.log(`🔐 Login: http://localhost:${PORT}/login.html`);
    console.log(`📝 Registro: http://localhost:${PORT}/register.html`);
  });
};

startServer();