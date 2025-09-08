document.addEventListener('DOMContentLoaded', () => {
  const form       = document.getElementById('formRegistro');
  const runInput   = document.getElementById('run');
  // acepta id="email" o id="correo"
  const correo     = document.getElementById('email') || document.getElementById('correo');
  const regionSel  = document.getElementById('region');
  const comunaSel  = document.getElementById('comuna');

  if (!form || !runInput || !correo || !regionSel || !comunaSel) {
    console.error('[registro.js] Faltan elementos del formulario. Revisa IDs: formRegistro, run, email/correo, region, comuna');
    return;
  }

  const CANDIDATES = ['../data/regiones.json', 'data/regiones.json'];

  // carga regiones/comunas
  (async function initRegiones() {
    try {
      const data = await fetchFirstWorking(CANDIDATES);
      const regiones = Object.keys(data).sort((a,b)=>a.localeCompare(b,'es'));
      regionSel.innerHTML =
        `<option value="">Seleccione región…</option>` +
        regiones.map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join('');

      regionSel.addEventListener('change', () => {
        const r = regionSel.value;
        const comunas = Array.isArray(data[r]) ? data[r] : [];
        comunaSel.innerHTML =
          `<option value="">Seleccione comuna…</option>` +
          comunas.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        comunaSel.disabled = comunas.length === 0;
        if (!comunas.length) comunaSel.value = '';
      });

      comunaSel.disabled = true;
    } catch (err) {
      console.error('[registro.js] No se pudo cargar regiones.json:', err);
      regionSel.innerHTML = `<option value="">(Error cargando regiones)</option>`;
      comunaSel.innerHTML = `<option value="">—</option>`;
      comunaSel.disabled = true;
    }
  })();

  // validaciones custom
  function validarRUNInput() {
    const raw = (runInput.value || '').trim();
    const okPattern = /^\d{7,8}[0-9Kk]$/.test(raw);
    let okDV = false;
    if (okPattern) okDV = validarRUN(raw);
    setValidity(runInput, okPattern && okDV,
      'RUN inválido. Ej: 19011022K (sin puntos ni guion y con dígito verificador correcto)');
  }

  function validarCorreoInput() {
    const v = (correo.value || '').trim();
    const maxOk = v.length <= 100;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    const domainOk = /@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i.test(v);
    setValidity(correo, maxOk && emailOk && domainOk,
      'Solo se permiten @duoc.cl, @profesor.duoc.cl o @gmail.com (máx. 100)');
  }

  runInput.addEventListener('input', validarRUNInput);
  runInput.addEventListener('blur',  validarRUNInput);
  correo.addEventListener('input',   validarCorreoInput);
  correo.addEventListener('blur',    validarCorreoInput);

  function validateAll() {
    validarRUNInput();
    validarCorreoInput();
  }

  // submit
  form.addEventListener('submit', (e) => {
    // fuerza validaciones custom
    validateAll();

    if (!form.checkValidity()) {
      e.preventDefault();
      e.stopPropagation();
      form.classList.add('was-validated');
      return;
    }

    e.preventDefault();
    const data = getFormData(form);
    console.log('[registro] OK', data);
    alert('Usuario registrado correctamente.');
    form.reset();
    form.classList.remove('was-validated');
    comunaSel.disabled = true;
  });

  // helpers
  function validarRUN(run) {
    const body = run.slice(0, -1);
    const dv   = run.slice(-1).toUpperCase();
    let suma = 0, mult = 2;
    for (let i = body.length - 1; i >= 0; i--) {
      suma += Number(body[i]) * mult;
      mult = mult === 7 ? 2 : mult + 1;
    }
    const resto = suma % 11;
    const dvCalcNum = 11 - resto;
    const dvCalc = dvCalcNum === 11 ? '0' : dvCalcNum === 10 ? 'K' : String(dvCalcNum);
    return dv === dvCalc;
  }

  async function fetchFirstWorking(paths) {
    let lastErr;
    for (const p of paths) {
      try {
        const r = await fetch(p, { cache: 'no-cache' });
        if (!r.ok) throw new Error('HTTP ' + r.status + ' en ' + p);
        return await r.json();
      } catch (e) { lastErr = e; }
    }
    throw lastErr || new Error('No pude cargar regiones.json');
  }

  function setValidity(input, condition, message) {
    if (condition) input.setCustomValidity('');
    else input.setCustomValidity(message || 'Campo inválido');
  }

  function getFormData(form) {
    const fd = new FormData(form);
    const obj = {};
    for (const [k, v] of fd.entries()) obj[k] = v;
    obj.region = regionSel.value;
    obj.comuna = comunaSel.value;
    return obj;
  }

  function esc(v) {
    return (v ?? '').toString().replace(/[<>&"]/g, s => ({'<':'&lt;','>':'&gt;','&':'&amp;'}[s]));
  }
});
