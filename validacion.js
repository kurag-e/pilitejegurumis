
window.onload = function () {
  document.getElementById("datos").addEventListener("submit", function (event) {
    let mensajeError = "";

    const nombre = document.getElementById("nom").value.trim();
    const email = document.getElementById("correo").value.trim();
    const pass = document.getElementById("pass").value;
    const region = document.getElementById("region").value;
    const comuna = document.getElementById("comuna").value;
    const acepta = document.getElementById("acepta").checked;

    // nombre
    if (nombre === "") {
      mensajeError += "El nombre no puede quedar vacío <br>";
    }

    // email
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === "") {
      mensajeError += "El correo no puede quedar vacío <br>";
    } else if (!regex.test(email)) {
      mensajeError += "El correo no tiene el formato solicitado <br>";
    }

    // validar contraseña (mínimo 8 caracteres y un número)
    const regexPass = /^(?=.*\d).{8,}$/;
    if (pass === "") {
      mensajeError += "La contraseña no puede quedar vacía <br>";
    } else if (!regexPass.test(pass)) {
      mensajeError +=
        "La contraseña debe tener al menos 8 caracteres e incluir un número <br>";
    }

    // validar región
    if (region === "") {
      mensajeError += "Debe seleccionar una región <br>";
    }

    // validar comuna
    if (comuna === "") {
      mensajeError += "Debe seleccionar una comuna <br>";
    }

    // validar aceptación de términos
    if (!acepta) {
      mensajeError += "Debe aceptar los términos y condiciones <br>";
    }

    // mostrar errores o permitir envío
    if (mensajeError !== "") {
      document.getElementById("errores").innerHTML = mensajeError;
      event.preventDefault();
    } else {
      document.getElementById("errores").innerHTML = "";
      alert("Registro enviado correctamente ✅");
    }
  });
};
