import React, { useEffect, useState } from 'react';
// Utilidad para formatear solo la fecha
function formatFecha(fechaStr) {
  if (!fechaStr) return '';
  const fecha = new Date(fechaStr);
  if (isNaN(fecha)) return fechaStr;
  return fecha.toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' });
}

// Utilidad para formatear la hora en formato 12h con am/pm
function formatHora(horaStr) {
  if (!horaStr) return '';
  // Si viene en formato "16:30", conviértelo a Date para formatear
  let [h, m] = horaStr.split(":");
  if (h === undefined || m === undefined) return horaStr;
  const date = new Date();
  date.setHours(Number(h));
  date.setMinutes(Number(m));
  return date.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', hour12: true });
}
import { getCitas, deleteCita, updateEstadoCita, getBarberos, getServicios } from '../api/api';
import { toast } from 'react-toastify';
import EditarCitaModal from './EditarCitaModal';
import ConfirmModal from './ConfirmModal';
import '../styles/AdminPanel.css';

function AdminCitasPanel() {
  const [showEditModal, setShowEditModal] = useState(false);
  const [editCita, setEditCita] = useState(null);
  const [barberos, setBarberos] = useState([]);
  const [servicios, setServicios] = useState([]);

  // Cargar barberos y servicios para el modal de edición
  const cargarDatosEdicion = async () => {
    setBarberos(await getBarberos());
    setServicios(await getServicios());
  };
  const [citas, setCitas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCitas = async () => {
    setLoading(true);
    try {
      const data = await getCitas();
      console.log('Citas recibidas:', data); // <-- Depuración
      setCitas(data);
    } catch (err) {
      setError('Error al cargar las citas', err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchCitas();
    // Escuchar evento para refrescar desde el dashboard
    const handler = () => fetchCitas();
    document.addEventListener('refreshCitas', handler);
    return () => document.removeEventListener('refreshCitas', handler);
  }, []);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [citaAEliminar, setCitaAEliminar] = useState(null);

  const handleDelete = async (id) => {
    setCitaAEliminar(id);
    setShowConfirmModal(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteCita(citaAEliminar);
      toast.success('Cita eliminada correctamente.');
      fetchCitas();
    } catch {
      toast.error('Error al eliminar cita');
    }
    setShowConfirmModal(false);
    setCitaAEliminar(null);
  };

  const handleEstado = async (id, estado) => {
    try {
      await updateEstadoCita(id, estado);
      toast.success('Estado de la cita actualizado.');
      fetchCitas();
      document.dispatchEvent(new CustomEvent('refreshCitas'));
    } catch {
      toast.error('Error al actualizar estado de la cita');
    }
  };

  if (loading) return <div>Cargando citas...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="admin-citas-panel">
      <h2>Citas registradas</h2>
      <table className="admin-citas-table">
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Barbero</th>
            <th>Servicio</th>
            <th>Precio</th>
            <th>Fecha</th>
            <th>Hora</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {citas.map((cita) => (
            <tr key={cita._id}>
              <td>{cita.cliente?.nombre}</td>
              <td>{cita.barbero?.nombre}</td>
              <td>{cita.servicio?.nombre}</td>
              <td>{cita.servicio?.precio != null ? cita.servicio.precio.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }) : '-'}</td>
              <td>{formatFecha(cita.fecha)}</td>
              <td>{formatHora(cita.hora)}</td>
              <td>
                <div className="estado-cita-wrapper">
                  <select
                    className={`estado-cita-select estado-${(cita.estado || 'Pendiente').toLowerCase()}`}
                    value={cita.estado || 'Pendiente'}
                    onChange={e => handleEstado(cita._id, e.target.value)}
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="Confirmada">Confirmada</option>
                    <option value="Cancelada">Cancelada</option>
                    <option value="Completada">Completada</option>
                  </select>
                </div>
              </td>
              <td>
                <button className="btn-edit" onClick={async () => {
                  setEditCita(cita);
                  await cargarDatosEdicion();
                  setShowEditModal(true);
                }}>Editar</button>
                <button className="btn-delete" onClick={() => handleDelete(cita._id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* El modal debe ir fuera de la tabla para evitar errores de nesting */}
      <EditarCitaModal
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        onSuccess={() => {
          setShowEditModal(false);
          fetchCitas();
        }}
        cita={editCita}
        barberos={barberos}
        servicios={servicios}
      />
      <ConfirmModal
        open={showConfirmModal}
        message="¿Estás seguro de que deseas eliminar esta cita? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={() => {
          setShowConfirmModal(false);
          setCitaAEliminar(null);
          toast.info('Eliminación cancelada');
        }}
      />
    </div>
  );
}

export default AdminCitasPanel;
