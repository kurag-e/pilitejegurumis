document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formCrearProducto");

  const iCodigo = document.getElementById("codigo");
  const iNombre = document.getElementById("nombre");
  const iDesc = document.getElementById("descripcion");
  const iPrecio = document.getElementById("precio");
  const iStock = document.getElementById("stock");
  const iStockC = document.getElementById("stockCritico");
  const iCat = document.getElementById("categoria");
  const iImg = document.getElementById("imagen");

  const KEY = "productos";

  function setInvalid(input, cond, msg) {
    const el = input.closest(".mb-3, .col-md-4")?.querySelector(".invalid-feedback");
    if (cond) {
      input.classList.add("is-invalid");
      if (el && msg) el.textContent = msg;
      return false;
    } else {
      input.classList.remove("is-invalid");
      return true;
    }
  }

  function urlFromFile(file) {
    // Devuelve una Promise con un DataURL (base64) del archivo (si existe)
    return new Promise((resolve) => {
      if (!file) return resolve("");
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result || "");
      reader.onerror = () => resolve("");
      reader.readAsDataURL(file);
    });
  }

  function uidFromCodigo(codigo) {
    const base = (codigo || "").toString().trim().toLowerCase()
      .replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const rand = Math.random().toString(36).slice(2, 6);
    return `${base || "prod"}-${rand}`;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const codigo = iCodigo.value.trim();
    const nombre = iNombre.value.trim();
    const descripcion = iDesc.value.trim();
    const precio = Number(iPrecio.value);
    const stock = Number(iStock.value);
    const stockCritico = iStockC.value === "" ? null : Number(iStockC.value);
    const categoria = iCat.value;
    const file = iImg.files?.[0] || null;

    // Validaciones
    let ok = true;
    ok &= setInvalid(iCodigo, !(codigo && codigo.length >= 3 && codigo.length <= 20), "Código requerido (mín 3, máx 20).");
    ok &= setInvalid(iNombre, !(nombre && nombre.length <= 100), "Nombre requerido (máx 100).");
    ok &= setInvalid(iDesc, !(descripcion.length <= 500), "Máx 500 caracteres.");
    ok &= setInvalid(iPrecio, !(Number.isFinite(precio) && precio >= 0), "Precio requerido (≥ 0).");
    ok &= setInvalid(iStock, !(Number.isFinite(stock) && Number.isInteger(stock) && stock >= 0), "Stock requerido (≥ 0, entero).");
    ok &= setInvalid(iStockC, !(stockCritico === null || (Number.isInteger(stockCritico) && stockCritico >= 0 && stockCritico <= stock)), "Stock crítico debe ser entero ≥ 0 y ≤ stock.");
    ok &= setInvalid(iCat, !categoria, "Seleccione una categoría.");

    ok = Boolean(ok);
    if (!ok) return;

    const imagen = await urlFromFile(file);

    const nuevo = {
      id: uidFromCodigo(codigo),
      codigo,
      nombre,
      descripcion,
      precio,
      stock,
      stockCritico: stockCritico === null ? undefined : stockCritico,
      categoria,
      imagen // DataURL o "" si no hay
    };

    // Guardar/actualizar en LocalStorage
    const arr = JSON.parse(localStorage.getItem(KEY) || "[]");
    const idx = arr.findIndex(p => (p.codigo || "").toLowerCase() === codigo.toLowerCase());
    if (idx >= 0) arr[idx] = { ...arr[idx], ...nuevo };
    else arr.push(nuevo);
    localStorage.setItem(KEY, JSON.stringify(arr));

    alert("Producto guardado correctamente.");
    form.reset();
  });
});
