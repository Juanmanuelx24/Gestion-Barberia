import React, { useEffect, useState } from 'react';
import { getBarberos } from '../api/api';
import '../styles/UserDashboard.css';

function UserBarberosCards() {
  const [barberos, setBarberos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBarberos().then(data => {
      setBarberos(data);
      setLoading(false);
    });
  }, []);

  if (loading) return <div className="user-barberos-loading">Cargando barberos...</div>;

  return (
    <div className="user-barberos-cards">
      {barberos.map(barbero => (
        <div className="user-barbero-card" key={barbero._id}>
          <div className="user-barbero-img-wrapper">
            <img
              src={barbero.imagen || '/public/Iconobarber.png'}
              alt={barbero.nombre}
              className="user-barbero-img"
            />
          </div>
          <div className="user-barbero-info">
            <h4 className="user-barbero-nombre">{barbero.nombre}</h4>
            <p className="user-barbero-exp">{barbero.experiencia || 'Barbero profesional'}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default UserBarberosCards;
