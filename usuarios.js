const URL_BASE = "http://localhost:3000";
const mostrarUsuarios = () => {
    fetch(`${url}/usuarios`)
        .then(response => response.json())
        .then(data => {
            let tbody = "";
            for (let i = 0; i < data.length; i++) {
                tbody += `<tr>
                            <td>${data[i].nombre}</td>
                            <td>${data[i].email}</td>
                            <td>${data[i].password}</td>
                          </tr>`;
            }
            document.getElementById("usuarios").innerHTML = tbody;
        })
        .catch(error => console.log(error));
};