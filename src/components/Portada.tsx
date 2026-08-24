import React from "react";

export const Portada: React .FC = () => {
    return(
        <section className="portada">
            <h1>
                ✨Te invitamos a celebrar el cumpleaños número 2 de Raquel✨
            </h1>
            <p className="mensaje">
               3 Juan 1:2: «Amado, yo deseo que seas prosperado en todas las cosas, y que tengas salud, así como prospera tu alma». 
            </p>
            <button className="boton">
              Abrir invitación
            </button>
        </section>
    );
}