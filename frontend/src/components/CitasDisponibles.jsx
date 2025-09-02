import { useState, useEffect } from 'react';
import '../styles/CitasDisponibles.css';

function CitasDisponibles({ onSelectCita }) {
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Aquí deberías hacer la llamada a tu API para obtener las citas disponibles
    const fetchCitas = async () => {
      try {
        const response = await fetch('/api/citas/disponibles');
        const data = await response.json();
        setCitas(data);
      } catch (error) {
        console.error('Error al cargar las citas:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCitas();
  }, []);

  if (loading) {
    return <div className="loading">Cargando citas disponibles...</div>;
  }

  return (
    <div className="citas-container">
      <h2>Citas Disponibles</h2>
      <div className="citas-grid">
        {citas.map((cita) => (
          <div key={cita._id} className="cita-card">
            <div className="cita-header">
              <i className="fas fa-clock"></i>
              <span>{new Date(cita.fecha).toLocaleDateString()}</span>
            </div>
            <div className="cita-body">
              <p><strong>Hora:</strong> {new Date(cita.fecha).toLocaleTimeString()}</p>
              <p><strong>Barbero:</strong> {cita.barbero.nombre}</p>
              <p><strong>Servicio:</strong> {cita.servicio.nombre}</p>
              <p><strong>Precio:</strong> ${cita.servicio.precio}</p>
            </div>
            <button 
              className="btn-reservar" 
              onClick={() => onSelectCita(cita)}
            >
              Reservar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CitasDisponibles;
