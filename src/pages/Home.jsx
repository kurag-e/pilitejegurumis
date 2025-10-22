import React from "react";

export default function Home() {
  return (
    <div className="content">
      <header className="container">
        <div className="row">
          <div className="col-12">
            <h1 className="titulo-principal">¡Bienvenido, Administrador!</h1>
          </div>
        </div>
      </header>

      <main className="container py-4 home-main">
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <img
              src="/img/bt21render.png"
              alt="Imagen de bienvenida"
              className="hero-img img-fluid d-block mx-auto mt-5"
            />
          </div>
        </div>

        <div className="row justify-content-center mt-4">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="caja-texto">
              <p className="texto-sombra mb-0">
                Selecciona una opción en la barra lateral para acceder a las páginas correspondientes. ദ്ദി(˵ •̀ ᴗ - ˵ ) ✧
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
