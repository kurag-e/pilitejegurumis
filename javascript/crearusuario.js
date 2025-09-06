document.addEventListener("DOMContentLoaded", () => {
  const selRegion = document.getElementById("region");
  const selComuna = document.getElementById("comuna");

  // Estado inicial: comuna deshabilitada hasta elegir región
  selComuna.disabled = true;

  // Carga regiones y comunas desde JSON
  fetch("../data/regiones_comunas.json")
    .then(r => {
      if (!r.ok) throw new Error("No se pudo cargar regiones_comunas.json");
      return r.json();
    })
    .then(mapRC => {
      // Poblar regiones
      const regiones = Object.keys(mapRC);
      const opts = regiones.map(r => `<option value="${r}">${r}</option>`).join("");
      selRegion.insertAdjacentHTML("beforeend", opts);

      // Al cambiar región, poblar comunas
      selRegion.addEventListener("change", () => {
        const region = selRegion.value;
        selComuna.innerHTML = `<option value="">Seleccione comuna...</option>`;
        if (!region) {
          selComuna.disabled = true;
          return;
        }
        const comunas = mapRC[region] || [];
        const optsC = comunas.map(c => `<option value="${c}">${c}</option>`).join("");
        selComuna.insertAdjacentHTML("beforeend", optsC);
        selComuna.disabled = false;
      });
    })
    .catch(err => {
      console.error("Error cargando regiones/comunas:", err);
    });
});
