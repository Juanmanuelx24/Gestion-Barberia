import React, { useState, useEffect } from 'react';
import { getServicios, createServicio, updateServicio, deleteServicio } from '../api/api';
import ConfirmModal from './ConfirmModal';
import '../styles/AdminPanel.css';
import { toast } from 'react-toastify';

function AdminServiciosPanel({ openNuevoServicio, onCloseNuevoServicio }) {
  const [servicios, setServicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [modalEditar, setModalEditar] = useState(false);
  const [servicioEditar, setServicioEditar] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [servicioAEliminar, setServicioAEliminar] = useState(null);
  const [modalNuevo, setModalNuevo] = useState(false);

  const fetchServicios = async () => {
    setLoading(true);
    try {
      const data = await getServicios();
      setServicios(data);
    } catch {
      setError('Error al cargar los servicios');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchServicios();
    // Escuchar evento para refrescar desde el dashboard
    const handler = () => fetchServicios();
    document.addEventListener('refreshServicios', handler);
    return () => document.removeEventListener('refreshServicios', handler);
  }, []);

  // Abrir modal desde el dashboard
  useEffect(() => {
    if (openNuevoServicio) setModalNuevo(true);
  }, [openNuevoServicio]);

  const handleDelete = (id) => {
    setServicioAEliminar(id);
    setConfirmOpen(true);
  };

  const confirmDelete = async () => {
    setConfirmOpen(false);
    if (!servicioAEliminar) return;
    try {
      await deleteServicio(servicioAEliminar);
      toast.success('¡Servicio eliminado exitosamente!');
      fetchServicios();
      document.dispatchEvent(new Event('refreshServicios'));
    } catch {
      toast.error('Error al eliminar el servicio');
    }
    setServicioAEliminar(null);
  };

  const handleEdit = (servicio) => {
    setServicioEditar(servicio);
    setModalEditar(true);
  };

  const handleUpdate = async (servicio) => {
    try {
      await updateServicio(servicio._id, servicio);
      toast.success('¡Servicio actualizado!');
      setModalEditar(false);
      setServicioEditar(null);
      fetchServicios();
      document.dispatchEvent(new Event('refreshServicios'));
    } catch {
      toast.error('Error al actualizar el servicio');
    }
  };

  const handleCreate = async (servicio) => {
    try {
      await createServicio(servicio);
      toast.success('¡Servicio creado!');
      setModalNuevo(false);
      fetchServicios();
      document.dispatchEvent(new Event('refreshServicios'));
    } catch {
      toast.error('Error al crear el servicio');
    }
  };

  return (
    <div className="admin-panel admin-servicios-panel">
      <div className="admin-panel-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <h2 style={{ margin: 0 }}>Servicios</h2>
        {/* El botón se controla desde el dashboard, así que lo ocultamos aquí */}
      </div>
      {loading ? (
        <p>Cargando...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table className="admin-table admin-servicios-table" style={{ minWidth: 700 }}>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Descripción</th>
                <th>Precio</th>
                <th>Duración</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {servicios.map((servicio) => (
                <tr key={servicio._id}>
                  <td style={{ fontWeight: 600 }}>{servicio.nombre}</td>
                  <td style={{ maxWidth: 260, whiteSpace: 'pre-line', overflowWrap: 'break-word' }}>{servicio.descripcion}</td>
                  <td style={{ color: '#232526', fontWeight: 700 }}>${servicio.precio.toLocaleString('es-CO')}</td>
                  <td>{servicio.duracion} min</td>
                  <td>
                    <button className="btn-edit" onClick={() => handleEdit(servicio)}>
                      Editar
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(servicio._id)}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {modalEditar && (
        <ServicioModal
          open={modalEditar}
          onClose={() => {
            setModalEditar(false);
            setServicioEditar(null);
          }}
          servicio={servicioEditar}
          onSave={handleUpdate}
        />
      )}
      {modalNuevo && (
        <ServicioModal
          open={modalNuevo}
          onClose={() => {
            setModalNuevo(false);
            if (onCloseNuevoServicio) onCloseNuevoServicio();
          }}
          onSave={handleCreate}
        />
      )}
      <ConfirmModal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={confirmDelete}
        message="¿Estás seguro de que deseas eliminar este servicio?"
      />
    </div>
  );
}

// Modal para crear/editar servicio
function ServicioModal({ open, servicio = {}, onClose, onSave }) {
  const [nombre, setNombre] = useState(servicio.nombre || '');
  const [descripcion, setDescripcion] = useState(servicio.descripcion || '');
  // Permitir que el precio se escriba con puntos o comas y mostrarlo como string
  const [precio, setPrecio] = useState(servicio.precio !== undefined && servicio.precio !== null ? servicio.precio.toString() : '');
  const [duracion, setDuracion] = useState(servicio.duracion || '');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open && servicio && servicio._id) {
      setNombre(servicio.nombre || '');
      setDescripcion(servicio.descripcion || '');
      setPrecio(servicio.precio !== undefined && servicio.precio !== null ? servicio.precio.toString() : '');
      setDuracion(servicio.duracion || '');
    } else if (open && !servicio._id) {
      // Solo limpiar los campos al abrir un modal de NUEVO servicio
      setNombre('');
      setDescripcion('');
      setPrecio('');
      setDuracion('');
    }
    // No limpiar los campos si solo se está escribiendo
    // Solo limpiar cuando cambia el modal o el servicio
    setError(null);
    setLoading(false);
    // eslint-disable-next-line
  }, [open, servicio?._id]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    if (!nombre || !precio || !duracion) {
      setError('Completa todos los campos obligatorios');
      setLoading(false);
      return toast.error('Completa todos los campos obligatorios');
    }
    // Limpiar el precio: quitar puntos, comas y convertir a número
    let precioLimpio = precio.toString().replace(/\./g, '').replace(/,/g, '');
    const precioNumber = Number(precioLimpio);
    if (isNaN(precioNumber) || precioNumber <= 0) {
      setError('El precio debe ser un número válido mayor a 0');
      setLoading(false);
      return toast.error('El precio debe ser un número válido mayor a 0');
    }
    try {
      await onSave({ ...servicio, nombre, descripcion, precio: precioNumber, duracion });
    } catch (err) {
      setError('Error al guardar el servicio', err);
      toast.error('Error al guardar el servicio');
    }
    setLoading(false);
  };

  const handleCancel = (e) => {
    e.preventDefault();
    onClose && onClose();
    toast.info('Acción cancelada');
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{servicio._id ? 'Editar Servicio' : 'Nuevo Servicio'}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre del servicio*"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
            autoFocus
          />
          <textarea
            placeholder="Descripción (opcional)"
            value={descripcion}
            onChange={e => setDescripcion(e.target.value)}
            rows={3}
          />
          <input
            type="text"
            inputMode="numeric"
            pattern="[0-9.,]*"
            placeholder="Precio*"
            value={precio}
            onChange={e => setPrecio(e.target.value)}
            required
            min={0}
            maxLength={12}
            autoComplete="off"
          />
          <input
            type="number"
            placeholder="Duración (min)*"
            value={duracion}
            onChange={e => setDuracion(e.target.value)}
            required
            min={1}
          />
          {error && <div className="error">{error}</div>}
          <div className="modal-actions">
            <button type="button" onClick={handleCancel} disabled={loading}>Cancelar</button>
            <button type="submit" disabled={loading}>{loading ? 'Guardando...' : (servicio._id ? 'Guardar' : 'Crear')}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminServiciosPanel;
