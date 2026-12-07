const fs = require('fs');
const path = require('path');

const CARPETA_DATOS = path.join(__dirname, 'data');

function leerJSON(nombreArchivo) {
  const ruta = path.join(CARPETA_DATOS, nombreArchivo);
  return JSON.parse(fs.readFileSync(ruta, 'utf8'));
}

function getPeliculas() {
  const peliculas = leerJSON('movies.json');

  for (const pelicula of peliculas) {
    let urlPortada;
    try {
      urlPortada = new URL(pelicula.posterUrl);
    } catch {
      throw new Error(`La película "${pelicula.title}" debe incluir una URL válida en "posterUrl".`);
    }

    if (!['http:', 'https:'].includes(urlPortada.protocol)) {
      throw new Error(`La película "${pelicula.title}" debe incluir una URL HTTP o HTTPS en "posterUrl".`);
    }
  }

  return peliculas;
}

function getPeliculaPorId(id) {
  return getPeliculas().find((p) => p.id === Number(id)) || null;
}

function getPeliculasRecientes(n = 6) {
  return [...getPeliculas()].sort((a, b) => b.year - a.year).slice(0, n);
}

function getUsuarios() {
  return leerJSON('users.json');
}

function autenticar(username, password) {
  const usuario = getUsuarios().find(
    (u) => u.username === username && u.password === password
  );
  return usuario ? { username: usuario.username } : null;
}

function getColeccion(username) {
  const usuario = getUsuarios().find((u) => u.username === username);
  if (!usuario) return [];

  const peliculas = getPeliculas();
  const agrupadas = new Map();

  for (const copia of usuario.copies) {
    const pelicula = peliculas.find((p) => p.id === copia.id_movie);
    if (!pelicula) continue;
    if (!agrupadas.has(pelicula.id)) {
      agrupadas.set(pelicula.id, { pelicula, copias: [] });
    }
    agrupadas.get(pelicula.id).copias.push({
      status: copia.status,
      format: copia.format
    });
  }
  return [...agrupadas.values()];
}

function getDetalleCopia(username, idPelicula) {
  const id = Number(idPelicula);
  if (!Number.isInteger(id)) return null;
  return getColeccion(username).find((item) => item.pelicula.id === id) || null;
}

module.exports = {
  getPeliculas,
  getPeliculaPorId,
  getPeliculasRecientes,
  autenticar,
  getColeccion,
  getDetalleCopia
};
