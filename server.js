const express = require('express');
const session = require('express-session');
const path = require('path');

const paginasRoutes = require('./routes/paginas');
const authRoutes = require('./routes/auth');
const catalogoRoutes = require('./routes/catalogo');

const app = express();
const PORT = process.env.PORT || 3000;

// Motor de plantillas: EJS, con las vistas en /views
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Archivos estáticos (CSS, JS del cliente)
app.use(express.static(path.join(__dirname, 'public')));

// Lectura de los datos de los formularios (POST)
app.use(express.urlencoded({ extended: false }));

// Sesiones: la cookie solo guarda el id de sesión, los datos quedan en el servidor
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'clave-solo-para-desarrollo',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 1000 * 60 * 60 // 1 hora
    }
  })
);

// Variables disponibles en TODAS las vistas
app.use((req, res, next) => {
  res.locals.usuario = req.session.usuario || null;
  res.locals.ruta = req.path;
  next();
});

// Rutas
app.use('/', paginasRoutes); // /  y  /contacto
app.use('/', authRoutes); //    /login  y  /logout
app.use('/', catalogoRoutes); // /coleccion  y  /copia/:id (protegidas)

// 404 para cualquier otra ruta
app.use((req, res) => {
  res.status(404).render('error', {
    codigo: 404,
    titulo: 'Página no encontrada',
    mensaje: 'La página que buscas no existe o se ha movido.'
  });
});

// Errores inesperados
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) return next(err);
  res.status(500).render('error', {
    codigo: 500,
    titulo: 'Error del servidor',
    mensaje: 'Ha ocurrido un error inesperado. Inténtalo de nuevo más tarde.'
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en marcha: http://localhost:${PORT}`);
});
