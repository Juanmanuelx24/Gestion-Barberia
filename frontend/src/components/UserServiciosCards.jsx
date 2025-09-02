import React, { useEffect, useState } from 'react';
import { getServicios } from '../api/api';
import '../styles/UserDashboard.css';

function UserServiciosCards({ onAgendar }) {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServicios().then(data => {
      setServicios(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="user-servicios-loading">Cargando servicios...</div>;

  return (
    <div className="user-servicios-cards">
      {servicios.map(servicio => (
        <div className="user-servicio-card" key={servicio._id}>
          <div className="user-servicio-card-header">
            <h3>{servicio.nombre}</h3>
            <span className="user-servicio-precio">
              ${servicio.precio.toLocaleString('es-CO')}
            </span>
          </div>
          <div className="user-servicio-card-body">
            <p className="user-servicio-desc">{servicio.descripcion}</p>
            <span className="user-servicio-duracion">{servicio.duracion} min</span>
          </div>
          <button className="user-servicio-agendar-btn" onClick={() => onAgendar(servicio)}>
            Agendar
          </button>
        </div>
      ))}
    </div>
  );
}

export default UserServiciosCards;
