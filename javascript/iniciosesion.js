document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('formLogin');
  if (!form) return;

  // precarga email si se marcó "recordarme" anteriormente
  const savedEmail = localStorage.getItem('pt_login_email');
  if (savedEmail) {
    const emailEl = document.getElementById('email');
    if (emailEl) emailEl.value = savedEmail;
    const chk = document.getElementById('recordarme');
    if (chk) chk.checked = true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // limpia estados previos
    Array.from(form.elements).forEach(el => el.classList.remove('is-invalid'));

    const email = (form.email?.value || '').trim();
    const pass  = (form.password?.value || '').trim();

    let ok = true;

    // validaciones simples
    if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 100) {
      form.email.classList.add('is-invalid');
      ok = false;
    }
    if (!pass || pass.length < 6) {
      form.password.classList.add('is-invalid');
      ok = false;
    }

    if (!ok) return;

    // recordarme
    const remember = document.getElementById('recordarme')?.checked;
    if (remember) localStorage.setItem('pt_login_email', email);
    else localStorage.removeItem('pt_login_email');

    localStorage.setItem('pt_is_logged', '1');

    // feedback rápido
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Ingresando…';
    }

    setTimeout(() => {
      window.location.href = 'home.html';
    }, 700);
  });
});
