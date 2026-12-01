// Simulación del formulario de contacto (todavía sin backend).
// El login ya NO se simula: lo procesa el servidor (POST /login).
(function () {
  const form = document.getElementById('form-contacto');
  if (!form) return;

  const caja = document.getElementById('mensaje-contacto');
  const vacio = (valor) => !valor || !valor.trim();

  function mostrar(texto, esError) {
    caja.hidden = false;
    caja.textContent = texto;
    caja.style.background = esError ? 'rgba(224, 82, 82, .15)' : '';
    caja.style.borderColor = esError ? '#e05252' : '';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (vacio(form.nombre.value) || vacio(form.email.value) || vacio(form.mensaje.value)) {
      return mostrar('Rellena todos los campos.', true);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.value)) {
      return mostrar('Introduce un correo electrónico válido.', true);
    }

    mostrar('Mensaje enviado (simulado). ¡Gracias por escribirnos!', false);
    form.reset();
  });
})();
