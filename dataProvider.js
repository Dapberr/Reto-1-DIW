// Módulo encapsulado de acceso a datos.
// El resto de la aplicación NO lee los JSON directamente: siempre pasa por aquí.
const fs = require('fs');
const path = require('path');

const CARPETA_DATOS = path.join(__dirname, 'data');

function leerJSON(nombreArchivo) {
  const ruta = path.join(CARPETA_DATOS, nombreArchivo);
  return JSON.parse(fs.readFileSync(ruta, 'utf8'));
}

// ---------- Películas ----------

function getPeliculas() {
  return leerJSON('movies.json');
}

function getPeliculaPorId(id) {
  return getPeliculas().find((p) => p.id === Number(id)) || null;
}

// Las n películas más recientes (por año de estreno)
function getPeliculasRecientes(n = 6) {
  return [...getPeliculas()].sort((a, b) => b.year - a.year).slice(0, n);
}

// ---------- Usuarios y autenticación ----------

function getUsuarios() {
  return leerJSON('users.json');
}

// Devuelve { username } si las credenciales son correctas; si no, null.
// Nunca se devuelve la contraseña ni se guarda en la sesión.
function autenticar(username, password) {
  const usuario = getUsuarios().find(
    (u) => u.username === username && u.password === password
  );
  return usuario ? { username: usuario.username } : null;
}

// ---------- Colección de un usuario ----------

// Copias del usuario agrupadas por película:
// [{ pelicula: {...}, copias: [{ status, format }, ...] }, ...]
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

// Detalle de una película SOLO si el usuario tiene copias de ella.
// Así un usuario no puede ver las copias de otro.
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
