
import React, { useState } from 'react';
import { getBarberos } from '../api/api';
import UserServiciosCards from '../components/UserServiciosCards';
import UserCitasTable from '../components/UserCitasTable';
import NuevaCitaModal from '../components/NuevaCitaModal';
import UserBarberosCards from '../components/UserBarberosCards';
import '../styles/UserDashboard.css';

function UserDashboard() {
  const [modalCitaOpen, setModalCitaOpen] = useState(false);
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);
  const [barberos, setBarberos] = useState([]);
  const [refreshCitas, setRefreshCitas] = useState(false);

  const handleAgendar = async (servicio) => {
    setServicioSeleccionado(servicio);
    // Cargar barberos solo si aún no están cargados
    if (barberos.length === 0) {
      const data = await getBarberos();
      setBarberos(data);
    }
    setModalCitaOpen(true);
  };

  return (
    <div className="dashboard-container" style={{ padding: '0 1.5rem' }}>
      <h2 className="dashboard-title">Bienvenido a tu panel de usuario</h2>
      <h3 id="servicios-section" style={{ color: '#b9931a', margin: '1.5rem 0 1rem 0', fontWeight: 700 }}>Servicios Disponibles</h3>
      <UserServiciosCards onAgendar={handleAgendar} />
      <h3 id="barberos-section" style={{ color: '#b9931a', margin: '2.2rem 0 1rem 0', fontWeight: 700 }}>Conoce a Nuestros Barberos</h3>
      <UserBarberosCards />
      <div id="citas-section">
        <UserCitasTable refresh={refreshCitas} />
      </div>
      {/* Si tienes una sección de barberos para usuarios, agrega aquí: */}
      {/* <div id="barberos-section"> ... </div> */}
      <NuevaCitaModal
        open={modalCitaOpen}
        onClose={() => setModalCitaOpen(false)}
        barberos={barberos}
        servicios={servicioSeleccionado ? [servicioSeleccionado] : []}
        clientes={[]}
        onSuccess={() => {
          setModalCitaOpen(false);
          setRefreshCitas(r => !r); // Fuerza refresco de citas
        }}
      />
    </div>
  );
}

export default UserDashboard;
