// Middleware de autenticación basado en la sesión de Express.

// Protege una ruta: si no hay usuario en sesión, redirige al login.
function requiereAuth(req, res, next) {
  if (req.session.usuario) return next();

  // Guardamos a dónde quería ir para llevarle allí después de iniciar sesión
  if (req.method === 'GET') {
    req.session.destino = req.originalUrl;
  }
  res.redirect('/login');
}

// Para /login: si ya hay sesión, no tiene sentido volver a mostrarlo.
function soloInvitados(req, res, next) {
  if (req.session.usuario) return res.redirect('/coleccion');
  next();
}

module.exports = { requiereAuth, soloInvitados };
