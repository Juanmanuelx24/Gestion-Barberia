
import React, { useEffect, useState } from 'react';
import { getCitasUsuario } from '../api/api';
import { useAuth } from '../context/useAuth';
import '../styles/UserDashboard.css';


function UserCitasTable({ refresh }) {
  const { user } = useAuth();
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?.id) return;
    setLoading(true);
    getCitasUsuario(user.id).then(data => {
      setCitas(data);
      setLoading(false);
    });
  }, [user, refresh]);

  if (loading) return <div className="user-citas-loading">Cargando tus citas...</div>;
  if (!citas.length) return <div className="user-citas-empty">No tienes citas reservadas.</div>;

  return (
    <div className="user-citas-table-wrapper">
      <h3 className="user-citas-title">Tus Citas Reservadas</h3>
      <table className="user-citas-table">
        <thead>
          <tr>
            <th>Servicio</th>
            <th>Barbero</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {citas.map(cita => (
            <tr key={cita._id}>
              <td>{cita.servicio?.nombre}</td>
              <td>{cita.barbero?.nombre}</td>
              <td>{cita.fecha ? new Date(cita.fecha).toLocaleDateString('es-CO') : '-'}</td>
              <td>{cita.hora}</td>
              <td><span className={`user-cita-estado user-cita-estado-${(cita.estado || 'pendiente').toLowerCase()}`}>{cita.estado}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default UserCitasTable;
