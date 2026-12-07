# MiColección Cine — Entrega 2

Aplicación web de gestión de colecciones de películas con **Node.js + Express**, plantillas **EJS**,
datos en **JSON** y control de acceso con **express-session**.

## Ejecutar

```bash
npm install
npm start
```

Abre http://localhost:3000

Variable opcional: `SESSION_SECRET` (clave de la sesión; en producción/Render defínela).

## Usuarios de prueba

| Usuario | Contraseña | Copias (id de película) |
|---|---|---|
| `usuario123` | `contraseña123` | 1, 2, 3 |
| `usuario456` | `contraseña456` | 4, 5, 6 |

## Rutas

| Ruta | Acceso | Descripción |
|---|---|---|
| `GET /` | pública | Inicio, con películas recientes leídas de `movies.json` |
| `GET /contacto` | pública | Formulario de contacto (envío simulado) |
| `GET /login` | pública | Formulario de login |
| `POST /login` | pública | Valida las credenciales contra `users.json` e inicia sesión |
| `POST /logout` | sesión | Cierra la sesión |
| `GET /coleccion` | **protegida** | Listado de las copias del usuario autenticado |
| `GET /copia/:id` | **protegida** | Detalle de la película `:id` y de las copias que tiene el usuario |
| otras | pública | Página de error 404 |

Si un usuario sin sesión entra en una ruta protegida, se le redirige a `/login` y, tras
identificarse, vuelve a la página que quería.
Un usuario solo puede ver sus propias copias: pedir la película de otro usuario devuelve 404.

Cada película de `data/movies.json` debe incluir `posterUrl` con una URL absoluta HTTP o HTTPS
de su portada. El catálogo valida este campo al cargar los datos y lo muestra en el inicio,
la colección y el detalle de cada película.

## Estructura

```
server.js                 Configuración de Express, EJS, sesión y rutas
dataProvider.js           Único módulo que lee los JSON (películas, usuarios, colección)
data/
  movies.json             Catálogo de películas
  users.json              Usuarios, contraseñas y sus copias
middleware/
  auth.js                 requiereAuth y soloInvitados
routes/
  paginas.js              /  y  /contacto
  auth.js                 /login y /logout
  catalogo.js             /coleccion y /copia/:id
views/                    Plantillas EJS
  partials/               cabecera.ejs y pie.ejs (compartidos por todas las vistas)
public/
  css/style.css
  js/main.js
HISTORIAS_DE_USUARIO.md   Entrega 1
```

## Reparto del trabajo

- **Parte A — datos y autenticación:** `server.js`, `dataProvider.js`, `data/`, `middleware/auth.js`,
  `routes/auth.js`, `package.json`.
- **Parte B — vistas y catálogo:** plantillas EJS (`views/`), `routes/paginas.js`, `routes/catalogo.js`,
  CSS y JS del cliente.
