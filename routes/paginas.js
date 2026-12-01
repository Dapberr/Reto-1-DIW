const express = require('express');
const data = require('../dataProvider');

const router = express.Router();

// Inicio: películas recientes leídas dinámicamente de movies.json
router.get('/', (req, res) => {
  res.render('index', { recientes: data.getPeliculasRecientes(6) });
});

router.get('/contacto', (req, res) => {
  res.render('contacto');
});

module.exports = router;
