const express = require('express');
const data = require('../dataProvider');

const router = express.Router();

router.get('/', (req, res) => {
  res.render('index', { peliculas: data.getPeliculas() });
});

router.get('/contacto', (req, res) => {
  res.render('contacto');
});

module.exports = router;
