document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formContacto');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    // validación extra run
    const run = document.getElementById('run').value.trim().toUpperCase();
    const runRegex = /^[0-9]{7,8}[0-9K]$/;
    if (!runRegex.test(run)) {
      alert('RUN inválido. Debe ser sin puntos ni guion, ej: 19011022K');
      return;
    }

    alert('Mensaje enviado correctamente.');
    form.reset();
    form.classList.remove('was-validated');
  });
});
