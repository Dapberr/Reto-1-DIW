const express = require('express');
const data = require('../dataProvider');
const { soloInvitados } = require('../middleware/auth');

const router = express.Router();

router.get('/login', soloInvitados, (req, res) => {
  res.render('login', { error: null, valorUsuario: '' });
});

// Errores genéricos, sesión renovada y redirecciones limitadas a rutas internas.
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
    return res.status(401).render('login', {
      error: 'Usuario o contraseña incorrectos.',
      valorUsuario: username
    });
  }

  const destino = req.session.destino;

  req.session.regenerate((err) => {
    if (err) return next(err);
    req.session.usuario = usuario.username;

    const esInterna =
      typeof destino === 'string' && destino.startsWith('/') && !destino.startsWith('//');
    res.redirect(esInterna ? destino : '/coleccion');
  });
});

router.post('/logout', (req, res, next) => {
  req.session.destroy((err) => {
    if (err) return next(err);
    res.clearCookie('connect.sid');
    res.redirect('/');
  });
});

module.exports = router;
