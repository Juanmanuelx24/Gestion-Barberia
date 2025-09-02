
import '../styles/Servicios.css';

function Servicios() {
  // Simulación de servicios
  const servicios = [
    { id: 1, nombre: 'Corte Clásico', precio: 15000 },
    { id: 2, nombre: 'Barba y Bigote', precio: 12000 },
    { id: 3, nombre: 'Corte + Barba', precio: 25000 },
  ];

  return (
    <div className="servicios-container">
      <div className="servicios-header">
        <h2>Servicios</h2>
      </div>
      <div className="servicios-list">
        {servicios.map(servicio => (
          <div className="servicio-card" key={servicio.id}>
            <div className="servicio-nombre">{servicio.nombre}</div>
            <div className="servicio-precio">${servicio.precio}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Servicios;
