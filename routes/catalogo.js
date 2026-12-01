const express = require('express');
const data = require('../dataProvider');
const { requiereAuth } = require('../middleware/auth');

const router = express.Router();

// Listado de las copias del usuario autenticado
router.get('/coleccion', requiereAuth, (req, res) => {
  const coleccion = data.getColeccion(req.session.usuario);
  res.render('coleccion', { coleccion });
});

// Detalle: el :id se captura con req.params
router.get('/copia/:id', requiereAuth, (req, res) => {
  const detalle = data.getDetalleCopia(req.session.usuario, req.params.id);

  if (!detalle) {
    // Mismo mensaje si no existe o si es de otro usuario: no revelamos nada
    return res.status(404).render('error', {
      codigo: 404,
      titulo: 'Copia no encontrada',
      mensaje: 'No tienes ninguna copia de esa película en tu colección.'
    });
  }

  res.render('copia', { pelicula: detalle.pelicula, copias: detalle.copias });
});

module.exports = router;
