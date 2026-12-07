function requiereAuth(req, res, next) {
  if (req.session.usuario) return next();

  if (req.method === 'GET') {
    // Recuerda la ruta para volver a ella tras iniciar sesión.
    req.session.destino = req.originalUrl;
  }
  res.redirect('/login');
}

function soloInvitados(req, res, next) {
  if (req.session.usuario) return res.redirect('/coleccion');
  next();
}

module.exports = { requiereAuth, soloInvitados };
