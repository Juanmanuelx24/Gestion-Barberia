import { useState, useEffect } from 'react';

import AdminCitasPanel from '../components/AdminCitasPanel';
import AdminBarberosPanel from '../components/AdminBarberosPanel';
import AdminServiciosPanel from '../components/AdminServiciosPanel';
import NuevoBarberoModal from '../components/NuevoBarberoModal';
import NuevaCitaModal from '../components/NuevaCitaModal';
import DashboardStats from '../components/DashboardStats';
import { getBarberos, getServicios, getCitas } from '../api/api';
import { useAuth } from '../context/useAuth';
import '../styles/Dashboard.css';
import '../styles/global-font.css';

function Dashboard() {
  const { user } = useAuth();
  const [showBarberoModal, setShowBarberoModal] = useState(false);
  const [showServicioModal, setShowServicioModal] = useState(false);
  const [showUserCitaModal, setShowUserCitaModal] = useState(false);
  const [userBarberos, setUserBarberos] = useState([]);
  const [userServicios, setUserServicios] = useState([]);
  const [stats, setStats] = useState({});
  const isAdmin = user?.rol?.toLowerCase() === 'admin';

  const cargarDatosUserCita = async () => {
    setUserBarberos(await getBarberos());
    setUserServicios(await getServicios());
    setShowUserCitaModal(true);
  };

  useEffect(() => {
    if (!isAdmin) return;
    const fetchStats = async () => {
      try {
        const [citas, barberos] = await Promise.all([
          getCitas(),
          getBarberos()
        ]);
        // Calcular stats
        const totalCitas = citas.length;
        const totalBarberos = barberos.length;
        let ingresosTotales = 0;
        let citasPendientes = 0, citasCompletadas = 0, citasCanceladas = 0, citasConfirmadas = 0;
        citas.forEach(cita => {
          if (cita.servicio && typeof cita.servicio.precio === 'number') {
            ingresosTotales += cita.servicio.precio;
          }
          switch ((cita.estado || '').toLowerCase()) {
            case 'pendiente':
              citasPendientes++;
              break;
            case 'completada':
              citasCompletadas++;
              break;
            case 'cancelada':
              citasCanceladas++;
              break;
            case 'confirmada':
              citasConfirmadas++;
              break;
            default:
              break;
          }
        });
        setStats({
          totalCitas,
          ingresosTotales,
          totalBarberos,
          citasPendientes,
          citasCompletadas,
          citasCanceladas,
          citasConfirmadas
        });
      } catch {
        setStats({});
      }
    };
    fetchStats();
    // Refrescar stats cuando se actualicen citas o barberos
    const refresh = () => fetchStats();
    document.addEventListener('refreshCitas', refresh);
    document.addEventListener('refreshBarberos', refresh);
    return () => {
      document.removeEventListener('refreshCitas', refresh);
      document.removeEventListener('refreshBarberos', refresh);
    };
  }, [isAdmin]);

  if (isAdmin) {
    return (
      <div className="dashboard">
        <header className="dashboard-header">
          <h1>Panel de Control</h1>
          <div className="header-actions" style={{ display: 'flex', gap: 12 }}>
            <button className="btn-action" onClick={() => setShowBarberoModal(true)}>
              <i className="fas fa-plus"></i>
              Nuevo Barbero
            </button>
            <button className="btn-action" onClick={() => setShowServicioModal(true)}>
              <i className="fas fa-plus"></i>
              Nuevo Servicio
            </button>
          </div>
        </header>
        <DashboardStats stats={stats} />
        <div className="dashboard-content">
          <AdminCitasPanel />
          <AdminBarberosPanel />
          <AdminServiciosPanel openNuevoServicio={showServicioModal} onCloseNuevoServicio={() => setShowServicioModal(false)} />
        </div>
        <NuevoBarberoModal
          open={showBarberoModal}
          onClose={() => setShowBarberoModal(false)}
          onSuccess={() => {
            setShowBarberoModal(false);
            document.dispatchEvent(new CustomEvent('refreshBarberos'));
          }}
        />
      </div>
    );
  }

  // Usuario normal: puede agendar cita y ver sus citas
  // (hooks y funciones movidos arriba para evitar duplicidad)
  if (!isAdmin) {
    return (
      <div className="dashboard">
        <div className="dashboard-content">
          <button className="btn-action" style={{marginBottom:16}} onClick={cargarDatosUserCita}>
            <i className="fas fa-calendar-plus"></i> Agendar Cita
          </button>
          {/* Elimina CitasDisponibles si no tienes endpoint /api/citas/disponibles */}
          {/* <CitasDisponibles onSelectCita={handleCitaSelect} /> */}
          <NuevaCitaModal
            open={showUserCitaModal}
            onClose={() => setShowUserCitaModal(false)}
            onSuccess={() => {
              setShowUserCitaModal(false);
              document.dispatchEvent(new CustomEvent('refreshCitas'));
            }}
            barberos={userBarberos}
            servicios={userServicios}
            clientes={[user]}
          />
        </div>
      </div>
    );
  }
}

export default Dashboard;
