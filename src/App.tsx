import Swal from 'sweetalert2';
import './App.css';

function App() {
  const mostrarInvitacion = () => {
    Swal.fire({
      title: '✨ ¡Te esperamos! ✨',
      html: `
        <div class="modal-invitacion">
          <h4 class="modal-palabras">
            Acompáñanos a celebrar dos añitos llenos de amor, risas y momentos inolvidables junto a nuestra pequeña Raquel. 💕
          </h4>
          
          <div class="modal-info">
            <p>📅 <strong>Fecha:</strong> Viernes, 28 de Agosto</p>
            <p>⏰ <strong>Hora:</strong> 5:00 p.m.</p>
            <p>📍 <strong>Lugar:</strong> [Calle 52 Pte. 288, 77539 Cancún, Q.R.]</p>
          </div>

          <a href="https://www.google.com/maps/place/Calle+52+Pte.+288,+77539+Canc%C3%BAn,+Q.R./@21.1484672,-86.8909056,15z/data=!4m6!3m5!1s0x8f4c2b51c87bdfad:0xfe42190495a4fd88!8m2!3d21.1501529!4d-86.8953642!16s%2Fg%2F11c4q9lp6v?entry=ttu&g_ep=EgoyMDI2MDgxOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener noreferrer" class="boton-maps-modal">
            📍 Abrir en Google Maps
          </a>
        </div>
      `,
      confirmButtonColor: '#a978d4',
      background: '#ffffff',
      customClass: {
        popup: 'tarjeta-sweetalert',
        title: 'titulo-sweetalert',
      }
    });
  };

  return (
    <main className="invitacion">
      {/* TARJETA CON FORMA DE SOBRE */}
      <div className="sobre-contenedor">
        
        {/* Solapa decorativa del sobre */}
        <div className="sobre-solapa"></div>

        {/* Contenido interno del sobre */}
        <section className="sobre-cuerpo">
          <div className="sello-corazon">❤️</div>
          
          <h1 className="titulo-sobre">
            Raquel
          </h1>
          <span className="subtitulo-sobre">¡Cumple 2 años! ✨</span>
          
          <h3 className="mensaje-sobre">
            3 Juan 1:2: «Amado, yo deseo que seas prosperado en todas las cosas, y que tengas salud, así como prospera tu alma».
          </h3>

          <button className="boton-sobre" onClick={mostrarInvitacion}>
            Abrir sobre
          </button> 
        </section>

      </div>
    </main>
  );
}

export default App;