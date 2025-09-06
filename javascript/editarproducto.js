document.addEventListener("DOMContentLoaded", () => {
  const KEY = "productos";
  const params = new URLSearchParams(location.search);
  const codigoParam = (params.get("codigo") || "").trim();

  const f = document.getElementById("formEditarProducto");
  const iCodigo = document.getElementById("codigo");
  const iNombre = document.getElementById("nombre");
  const iDesc = document.getElementById("descripcion");
  const iPrecio = document.getElementById("precio");
  const iStock = document.getElementById("stock");
  const iStockC = document.getElementById("stockCritico");
  const iCat = document.getElementById("categoria");
  const iImg = document.getElementById("imagen");

  if (!codigoParam) {
    alert("Falta ?codigo= en la URL");
    location.href = "3listaproductos.html";
    return;
  }

  const arr = JSON.parse(localStorage.getItem(KEY) || "[]");
  const prod = arr.find(p => (p.codigo || "").toLowerCase() === codigoParam.toLowerCase());

  if (!prod) {
    alert("Producto no encontrado.");
    location.href = "3listaproductos.html";
    return;
  }

  // Precargar
  iCodigo.value = prod.codigo || "";
  iNombre.value = prod.nombre || "";
  iDesc.value = prod.descripcion || "";
  iPrecio.value = prod.precio ?? 0;
  iStock.value = prod.stock ?? 0;
  iStockC.value = prod.stockCritico ?? "";
  iCat.value = prod.categoria || "";
  iImg.value = prod.imagen || "";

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

  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = iNombre.value.trim();
    const descripcion = iDesc.value.trim();
    const precio = Number(iPrecio.value);
    const stock = Number(iStock.value);
    const stockCritico = iStockC.value === "" ? null : Number(iStockC.value);
    const categoria = iCat.value;
    const imagen = iImg.value.trim();

    let ok = true;
    ok &= setInvalid(iNombre, !(nombre && nombre.length <= 100), "Nombre requerido (máx 100).");
    ok &= setInvalid(iDesc, !(descripcion.length <= 500), "Máx 500 caracteres.");
    ok &= setInvalid(iPrecio, !(Number.isFinite(precio) && precio >= 0), "Precio (≥ 0).");
    ok &= setInvalid(iStock, !(Number.isFinite(stock) && Number.isInteger(stock) && stock >= 0), "Stock entero (≥ 0).");
    ok &= setInvalid(iStockC, !(stockCritico === null || (Number.isInteger(stockCritico) && stockCritico >= 0 && stockCritico <= stock)), "Stock crítico debe ser ≤ stock.");
    ok &= setInvalid(iCat, !categoria, "Seleccione una categoría.");

    ok = Boolean(ok);
    if (!ok) return;

    // Actualizar en LocalStorage
    const idx = arr.findIndex(p => (p.codigo || "").toLowerCase() === codigoParam.toLowerCase());
    if (idx >= 0) {
      arr[idx] = {
        ...arr[idx],
        nombre, descripcion, precio, stock,
        stockCritico: stockCritico === null ? undefined : stockCritico,
        categoria,
        imagen
      };
      localStorage.setItem(KEY, JSON.stringify(arr));
      alert("Producto actualizado.");
      location.href = "3listaproductos.html";
    }
  });
});
