const express = require('express');
const router = express.Router();

const authRoutes = require('./auth');
const usuarioRoutes = require('./usuarios');
const perfilRoutes = require('./perfiles');
const instrumentoRoutes = require('./instrumentos');
const generoRoutes = require('./generos');
const muestraRoutes = require('./muestras');
const mensajeRoutes = require('./mensajes');
const referenciaRoutes = require('./referencias');
const eventoRoutes = require('./eventos');
const bloqueoRoutes = require('./bloqueos');
const reporteRoutes = require('./reportes');
const noteRoutes = require('./notes');

const apiRoutes = [
  { path: '/auth', route: authRoutes },
  { path: '/usuarios', route: usuarioRoutes },
  { path: '/perfiles', route: perfilRoutes },
  { path: '/instrumentos', route: instrumentoRoutes },
  { path: '/generos', route: generoRoutes },
  { path: '/muestras', route: muestraRoutes },
  { path: '/mensajes', route: mensajeRoutes },
  { path: '/referencias', route: referenciaRoutes },
  { path: '/eventos', route: eventoRoutes },
  { path: '/bloqueos', route: bloqueoRoutes },
  { path: '/reportes', route: reporteRoutes },
  { path: '/notes', route: noteRoutes },
];

apiRoutes.forEach(route => router.use(route.path, route.route));

module.exports = router;