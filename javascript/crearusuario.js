document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formCrearUsuario");
  const selRegion = document.getElementById("region");
  const selComuna = document.getElementById("comuna");

  // ===== Utilidades de validación =====
  const EMAIL_OK = ["duoc.cl", "profesor.duoc.cl", "gmail.com"];

  function emailOk(email) {
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return false;
    const d = email.split("@")[1].toLowerCase();
    return EMAIL_OK.some(x => d.endsWith(x));
  }

  function validarRUN(run) {
    const clean = (run || "").toUpperCase().replace(/[^0-9K]/g, "");
    if (clean.length < 7 || clean.length > 9) return false;
    const cuerpo = clean.slice(0, -1);
    const dv = clean.slice(-1);
    let suma = 0, mul = 2;
    for (let i = cuerpo.length - 1; i >= 0; i--) {
      suma += parseInt(cuerpo[i], 10) * mul;
      mul = mul === 7 ? 2 : mul + 1;
    }
    const res = 11 - (suma % 11);
    const dvCalc = res === 11 ? "0" : res === 10 ? "K" : String(res);
    return dv === dvCalc;
  }

  function setInvalid(input, cond, msgSelector) {
    // cond = true si hay error
    const msg = input.closest(".mb-3")?.querySelector(".invalid-feedback");
    if (cond) {
      input.classList.add("is-invalid");
      if (msg && msgSelector) msg.textContent = msgSelector;
      return false;
    } else {
      input.classList.remove("is-invalid");
      return true;
    }
  }

  // ===== Regiones y Comunas =====
  selComuna.disabled = true;
  selComuna.classList.add("disabled");
  selComuna.innerHTML = `<option value="">Seleccione comuna...</option>`;

  const FALLBACK_MAP = {
    // fallback mínimo por región (puedes ampliar si quieres)
    "Metropolitana de Santiago": ["Santiago","Ñuñoa","Providencia","Puente Alto","Maipú"],
    "Valparaíso": ["Valparaíso","Viña del Mar","Quilpué","Villa Alemana"],
    "Biobío": ["Concepción","Talcahuano","Los Ángeles"],
  };

  function poblarRegiones(mapRC) {
    const regiones = Object.keys(mapRC).sort((a,b)=>a.localeCompare(b,"es"));
    selRegion.insertAdjacentHTML(
      "beforeend",
      regiones.map(r => `<option value="${r}">${r}</option>`).join("")
    );
    selRegion.addEventListener("change", () => {
      const region = selRegion.value;
      selComuna.innerHTML = `<option value="">Seleccione comuna...</option>`;
      if (!region) {
        selComuna.disabled = true;
        selComuna.classList.add("disabled");
        return;
      }
      const comunas = (mapRC[region] || []).slice().sort((a,b)=>a.localeCompare(b,"es"));
      selComuna.insertAdjacentHTML(
        "beforeend",
        comunas.map(c => `<option value="${c}">${c}</option>`).join("")
      );
      selComuna.disabled = false;
      selComuna.classList.remove("disabled");
    });
  }

  // Cargar desde JSON (recomendado por tu entrega); si falla, usar fallback del JS
  fetch("../data/regiones.json")
    .then(r => {
      if (!r.ok) throw new Error("No se pudo cargar regiones.json");
      return r.json();
    })
    .then(mapRC => poblarRegiones(mapRC))
    .catch(() => poblarRegiones(FALLBACK_MAP));

  // ===== Validación en tiempo real (opcional, mejora UX) =====
  const iRun = document.getElementById("run");
  const iNombre = document.getElementById("nombre");
  const iApellidos = document.getElementById("apellidos");
  const iCorreo = document.getElementById("correo");
  const iFecha = document.getElementById("fechaNacimiento"); // opcional
  const iTipo = document.getElementById("tipoUsuario");
  const iDireccion = document.getElementById("direccion");

  iRun.addEventListener("input", () => {
    // limpiar puntos/guiones visualmente si el user los pega
    iRun.value = iRun.value.replace(/[.\-]/g, "").toUpperCase();
  });

  iRun.addEventListener("blur", () => {
    const val = iRun.value.trim().toUpperCase();
    setInvalid(
      iRun,
      !(val && /^[0-9]{7,8}[K0-9]{1}$/.test(val) && validarRUN(val)),
      "RUN inválido o requerido."
    );
  });

  iNombre.addEventListener("blur", () => {
    const val = iNombre.value.trim();
    setInvalid(iNombre, !(val && val.length <= 50), "Nombre requerido (máx 50 caracteres).");
  });

  iApellidos.addEventListener("blur", () => {
    const val = iApellidos.value.trim();
    setInvalid(iApellidos, !(val && val.length <= 100), "Apellidos requeridos (máx 100).");
  });

  iCorreo.addEventListener("blur", () => {
    const val = iCorreo.value.trim();
    setInvalid(
      iCorreo,
      !(val && val.length <= 100 && emailOk(val)),
      "Correo inválido o no permitido (usa duoc.cl, profesor.duoc.cl o gmail.com)."
    );
  });

  iTipo.addEventListener("change", () => {
    setInvalid(iTipo, !iTipo.value, "Seleccione el tipo de usuario.");
  });

  selRegion.addEventListener("change", () => {
    setInvalid(selRegion, !selRegion.value, "Seleccione una región.");
    // comuna se maneja en el change de arriba
  });

  selComuna.addEventListener("change", () => {
    setInvalid(selComuna, !selComuna.value, "Seleccione una comuna.");
  });

  iDireccion.addEventListener("blur", () => {
    const val = iDireccion.value.trim();
    setInvalid(iDireccion, !(val && val.length <= 300), "Dirección requerida (máx 300).");
  });

  // ===== Submit =====
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const run = iRun.value.trim().toUpperCase().replace(/[.\-]/g, "");
    const nombre = iNombre.value.trim();
    const apellidos = iApellidos.value.trim();
    const correo = iCorreo.value.trim();
    const fechaNacimiento = iFecha.value || ""; // opcional
    const tipoUsuario = iTipo.value;
    const region = selRegion.value;
    const comuna = selComuna.value;
    const direccion = iDireccion.value.trim();

    // Validaciones según pauta
    let ok = true;

    ok &= setInvalid(
      iRun,
      !(run && /^[0-9]{7,8}[K0-9]{1}$/.test(run) && validarRUN(run)),
      "RUN inválido o requerido."
    );
    ok &= setInvalid(iNombre, !(nombre && nombre.length <= 50), "Nombre requerido (máx 50).");
    ok &= setInvalid(iApellidos, !(apellidos && apellidos.length <= 100), "Apellidos requeridos (máx 100).");
    ok &= setInvalid(
      iCorreo,
      !(correo && correo.length <= 100 && emailOk(correo)),
      "Correo inválido o no permitido (duoc.cl, profesor.duoc.cl o gmail.com)."
    );
    ok &= setInvalid(iTipo, !tipoUsuario, "Seleccione el tipo de usuario.");
    ok &= setInvalid(selRegion, !region, "Seleccione una región.");
    ok &= setInvalid(selComuna, !comuna, "Seleccione una comuna.");
    ok &= setInvalid(iDireccion, !(direccion && direccion.length <= 300), "Dirección requerida (máx 300).");

    // ok es un número por el uso de &=; conviértelo a boolean
    ok = Boolean(ok);

    if (!ok) return;

    // ===== Guardado simple (LocalStorage) para probar =====
    const u = { run, nombre, apellidos, correo, fechaNacimiento, tipoUsuario, region, comuna, direccion };
    const KEY = "usuarios";
    const arr = JSON.parse(localStorage.getItem(KEY) || "[]");
    const idx = arr.findIndex(x => x.run === run);
    if (idx >= 0) arr[idx] = u; else arr.push(u);
    localStorage.setItem(KEY, JSON.stringify(arr));

    // Feedback
    alert("Usuario guardado correctamente.");
    form.reset();
    selComuna.disabled = true;
    selComuna.classList.add("disabled");
    selComuna.innerHTML = `<option value="">Seleccione comuna...</option>`;
  });
});
