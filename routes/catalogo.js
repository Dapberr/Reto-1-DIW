const express = require('express');
const data = require('../dataProvider');
const { requiereAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/coleccion', requiereAuth, (req, res) => {
  const coleccion = data.getColeccion(req.session.usuario);
  res.render('coleccion', { coleccion });
});

router.get('/copia/:id', requiereAuth, (req, res) => {
  const detalle = data.getDetalleCopia(req.session.usuario, req.params.id);

  if (!detalle) {
    // Mantiene la misma respuesta para IDs ajenos e inexistentes.
    return res.status(404).render('error', {
      codigo: 404,
      titulo: 'Copia no encontrada',
      mensaje: 'No tienes ninguna copia de esa película en tu colección.'
    });
  }

  res.render('copia', { pelicula: detalle.pelicula, copias: detalle.copias });
});

module.exports = router;
