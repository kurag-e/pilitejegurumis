document.addEventListener("DOMContentLoaded", () => {
  const KEY = "usuarios";
  const params = new URLSearchParams(location.search);
  const runParam = (params.get("run") || "").toUpperCase().replace(/[.\-]/g,"");

  const form = document.getElementById("formEditarUsuario");
  const iRun = document.getElementById("run");
  const iNombre = document.getElementById("nombre");
  const iApellidos = document.getElementById("apellidos");
  const iCorreo = document.getElementById("correo");
  const iFecha = document.getElementById("fechaNacimiento");
  const iTipo = document.getElementById("tipoUsuario");
  const selRegion = document.getElementById("region");
  const selComuna = document.getElementById("comuna");
  const iDireccion = document.getElementById("direccion");

  if (!runParam) {
    alert("Falta ?run= en la URL");
    location.href = "2listausuarios.html";
    return;
  }

  // validaciones
  const EMAIL_OK = ["duoc.cl","profesor.duoc.cl","gmail.com"];
  function emailOk(email){
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return false;
    const d = email.split("@")[1].toLowerCase();
    return EMAIL_OK.some(x => d.endsWith(x));
  }
  function validarRUN(run){
    const clean = (run||"").toUpperCase().replace(/[^0-9K]/g,"");
    if(clean.length<7 || clean.length>9) return false;
    const cuerpo = clean.slice(0,-1), dv = clean.slice(-1);
    let suma=0, mul=2;
    for(let i=cuerpo.length-1;i>=0;i--){
      suma += parseInt(cuerpo[i],10)*mul;
      mul = mul===7 ? 2 : mul+1;
    }
    const res = 11 - (suma % 11);
    const dvCalc = res===11 ? "0" : res===10 ? "K" : String(res);
    return dv===dvCalc;
  }
  function setInvalid(input, cond, msg){
    const el = input.closest(".mb-3")?.querySelector(".invalid-feedback");
    if(cond){ input.classList.add("is-invalid"); if(el&&msg) el.textContent = msg; return false; }
    input.classList.remove("is-invalid"); return true;
  }

  function getLocalUsuarios(){
    try{ return JSON.parse(localStorage.getItem(KEY) || "[]"); }catch{ return []; }
  }
  async function getBaseUsuarios(){
    try{
      const r = await fetch("../data/usuarios.json");
      return r.ok ? await r.json() : [];
    }catch{ return []; }
  }

  // regiones/comunas
  let MAP_RC = {};
  fetch("../data/regiones.json")
    .then(r => r.ok ? r.json() : ({}))
    .then(map => { MAP_RC = map; poblarRegiones(); cargarUsuario(); })
    .catch(()=> { MAP_RC = {}; poblarRegiones(); cargarUsuario(); });

  function poblarRegiones(){
    selComuna.disabled = true;
    selRegion.innerHTML = `<option value="">Seleccione región...</option>`;
    selComuna.innerHTML = `<option value="">Seleccione comuna...</option>`;
    const regiones = Object.keys(MAP_RC);
    if (regiones.length){
      selRegion.insertAdjacentHTML("beforeend",
        regiones.sort((a,b)=>a.localeCompare(b,"es")).map(r=>`<option value="${r}">${r}</option>`).join("")
      );
    }
    selRegion.addEventListener("change", () => {
      const r = selRegion.value;
      selComuna.innerHTML = `<option value="">Seleccione comuna...</option>`;
      if(!r){ selComuna.disabled = true; return; }
      const comunas = (MAP_RC[r] || []).slice().sort((a,b)=>a.localeCompare(b,"es"));
      selComuna.insertAdjacentHTML("beforeend",
        comunas.map(c=>`<option value="${c}">${c}</option>`).join("")
      );
      selComuna.disabled = false;
    });
  }

  async function cargarUsuario(){
    const base = await getBaseUsuarios();
    const local = getLocalUsuarios();
    const map = new Map();
    for(const u of base) if(u?.run) map.set(u.run.toUpperCase(), u);
    for(const u of local) if(u?.run) map.set(u.run.toUpperCase(), u); // local pisa
    const u = map.get(runParam);

    if(!u){
      alert("Usuario no encontrado.");
      location.href = "2listausuarios.html";
      return;
    }

    iRun.value = (u.run || "").toUpperCase();
    iNombre.value = u.nombre || "";
    iApellidos.value = u.apellidos || "";
    iCorreo.value = u.correo || "";
    iFecha.value = u.fechaNacimiento || "";
    iTipo.value = u.tipoUsuario || "";

    if (u.region && selRegion.querySelector(`option[value="${u.region}"]`)) {
      selRegion.value = u.region;
      selRegion.dispatchEvent(new Event("change"));
      if (u.comuna) {
        setTimeout(()=> {
          if (selComuna.querySelector(`option[value="${u.comuna}"]`)) {
            selComuna.value = u.comuna;
          }
          selComuna.disabled = !selComuna.value;
        }, 0);
      }
    }
    iDireccion.value = u.direccion || "";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const run = iRun.value.toUpperCase().replace(/[.\-]/g,"");
    const nombre = iNombre.value.trim();
    const apellidos = iApellidos.value.trim();
    const correo = iCorreo.value.trim();
    const fechaNacimiento = iFecha.value || "";
    const tipoUsuario = iTipo.value;
    const region = selRegion.value;
    const comuna = selComuna.value;
    const direccion = iDireccion.value.trim();

    let ok = true;
    ok &= setInvalid(iRun, !(run && /^[0-9]{7,8}[K0-9]$/.test(run) && validarRUN(run)), "RUN inválido.");
    ok &= setInvalid(iNombre, !(nombre && nombre.length <= 50), "Nombre requerido (máx 50).");
    ok &= setInvalid(iApellidos, !(apellidos && apellidos.length <= 100), "Apellidos requeridos (máx 100).");
    ok &= setInvalid(iCorreo, !(correo && correo.length <= 100 && emailOk(correo)), "Correo inválido o no permitido.");
    ok &= setInvalid(iTipo, !tipoUsuario, "Seleccione el tipo de usuario.");
    ok &= setInvalid(selRegion, !region, "Seleccione una región.");
    ok &= setInvalid(selComuna, !comuna, "Seleccione una comuna.");
    ok &= setInvalid(iDireccion, !(direccion && direccion.length <= 300), "Dirección requerida (máx 300).");
    ok = Boolean(ok);
    if(!ok) return;

    const arr = getLocalUsuarios();
    const idx = arr.findIndex(x => (x.run || "").toUpperCase() === run);
    const nuevo = { run, nombre, apellidos, correo, fechaNacimiento, tipoUsuario, region, comuna, direccion };
    if (idx >= 0) arr[idx] = { ...arr[idx], ...nuevo };
    else arr.push(nuevo);
    localStorage.setItem(KEY, JSON.stringify(arr));

    alert("Usuario actualizado.");
    location.href = "2listausuarios.html";
  });
});
