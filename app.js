const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Servir archivos estáticos desde la carpeta 'src/public'
app.use(express.static(path.join(__dirname, 'src/public')));

// Middleware para proteger rutas del frontend
const { protect } = require('./src/middlewares/auth');

// Rutas de la API
const authRoutes = require('./src/routes/auth');
const usuarioRoutes = require('./src/routes/usuarios');
const perfilRoutes = require('./src/routes/perfiles');
const instrumentoRoutes = require('./src/routes/instrumentos');
const generoRoutes = require('./src/routes/generos');
const muestraRoutes = require('./src/routes/muestras');
const mensajeRoutes = require('./src/routes/mensajes');
const referenciaRoutes = require('./src/routes/referencias');
const eventoRoutes = require('./src/routes/eventos');
const bloqueoRoutes = require('./src/routes/bloqueos');
const reporteRoutes = require('./src/routes/reportes');
const noteRoutes = require('./src/routes/notes'); // Importar rutas de notas

app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/perfiles', perfilRoutes);
app.use('/api/instrumentos', instrumentoRoutes);
app.use('/api/generos', generoRoutes);
app.use('/api/muestras', muestraRoutes);
app.use('/api/mensajes', mensajeRoutes);
app.use('/api/referencias', referenciaRoutes);
app.use('/api/eventos', eventoRoutes);
app.use('/api/bloqueos', bloqueoRoutes);
app.use('/api/reportes', reporteRoutes);
app.use('/api/notes', noteRoutes); // Usar rutas de notas

// Redirigir la ruta raíz a la página de login
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'login.html'));
});

// Proteger la ruta del dashboard
app.get('/dashboard.html', protect, (req, res) => {
  res.sendFile(path.join(__dirname, 'src/public', 'dashboard.html'));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});