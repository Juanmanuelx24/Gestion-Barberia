

import React, { useState, useEffect } from 'react';
import { getBarberos, deleteBarbero } from '../api/api';
import EditarBarberoModal from './EditarBarberoModal';
import ConfirmModal from './ConfirmModal';
import '../styles/AdminPanel.css';
import { toast } from 'react-toastify';


function AdminBarberosPanel() {
  const [barberos, setBarberos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalEditar, setModalEditar] = useState(false);
  const [barberoEditar, setBarberoEditar] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [barberoAEliminar, setBarberoAEliminar] = useState(null);

  const fetchBarberos = async () => {
    setLoading(true);
    try {
      const data = await getBarberos();
      setBarberos(data);
    } catch (err) {
      setError('Error al cargar los barberos',err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBarberos();
    // Escuchar evento para refrescar desde el dashboard
    const handler = () => fetchBarberos();
    document.addEventListener('refreshBarberos', handler);
    return () => document.removeEventListener('refreshBarberos', handler);
  }, []);

  const handleDelete = (id) => {
    setBarberoAEliminar(id);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    setConfirmOpen(false);
    if (!barberoAEliminar) return;
    try {
      await deleteBarbero(barberoAEliminar);
      toast.success('¡Barbero eliminado exitosamente!');
      fetchBarberos();
      document.dispatchEvent(new CustomEvent('refreshBarberos'));
    } catch (err) {
      const msg = err?.response?.data?.message || 'Error al eliminar barbero';
      toast.error(msg);
    }
    setBarberoAEliminar(null);
  };

  const cancelDelete = () => {
    setConfirmOpen(false);
    setBarberoAEliminar(null);
    toast.info('Eliminación cancelada');
  };

  const handleOpenEditar = (barbero) => {
    setBarberoEditar(barbero);
    setModalEditar(true);
  };

  const handleCloseEditar = () => {
    setModalEditar(false);
    setBarberoEditar(null);
  };

  if (loading) return <div>Cargando barberos...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="admin-barberos-panel">
      <h2>Barberos registrados</h2>
      <table className="admin-barberos-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Especialidad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {barberos.map((barbero) => (
            <tr key={barbero._id}>
              <td>{barbero.nombre}</td>
              <td>{barbero.especialidad}</td>
              <td>
                <button className="btn-edit" onClick={() => handleOpenEditar(barbero)} style={{marginRight:8}}>Editar</button>
                <button className="btn-delete" onClick={() => handleDelete(barbero._id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <EditarBarberoModal
        open={modalEditar}
        onClose={handleCloseEditar}
        barbero={barberoEditar}
        onSuccess={fetchBarberos}
      />
      <ConfirmModal
        open={confirmOpen}
        message={"¿Estás seguro de que deseas eliminar este barbero? Esta acción no se puede deshacer."}
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
    </div>
  );
}

export default AdminBarberosPanel;
