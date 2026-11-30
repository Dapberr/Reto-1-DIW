const express = require('express');
const data = require('../dataProvider');
const { soloInvitados } = require('../middleware/auth');

const router = express.Router();

// Formulario de login
router.get('/login', soloInvitados, (req, res) => {
  res.render('login', { error: null, valorUsuario: '' });
});

// Validación real contra users.json
router.post('/login', soloInvitados, (req, res, next) => {
  const username = (req.body.usuario || '').trim();
  const password = req.body.password || '';

  if (!username || !password) {
    return res.status(400).render('login', {
      error: 'Introduce tu usuario y tu contraseña.',
      valorUsuario: username
    });
  }

  const usuario = data.autenticar(username, password);
  if (!usuario) {
    // Mensaje genérico: no revelamos si falló el usuario o la contraseña
    return res.status(401).render('login', {
      error: 'Usuario o contraseña incorrectos.',
      valorUsuario: username
    });
  }

  const destino = req.session.destino;

  // Nuevo id de sesión al iniciar sesión (evita la fijación de sesión)
  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.usuario = usuario.username;

    // Solo redirigimos a rutas internas
    const esInterna =
      typeof destino === 'string' && destino.startsWith('/') && !destino.startsWith('//');
    res.redirect(esInterna ? destino : '/coleccion');
  });
});

// Cerrar sesión (POST para que no se pueda provocar desde un simple enlace)
router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;
