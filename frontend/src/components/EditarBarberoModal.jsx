
import React, { useState, useEffect } from 'react';
import { updateBarbero } from '../api/api';
import { toast } from 'react-toastify';

function EditarBarberoModal({ open, onClose, barbero, onSuccess }) {
  const [nombre, setNombre] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (barbero) {
      setNombre(barbero.nombre || '');
      setEspecialidad(barbero.especialidad || '');
    }
  }, [barbero]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await updateBarbero(barbero._id, { nombre, especialidad });
      toast.success('Barbero actualizado correctamente.');
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al actualizar barbero');
      toast.error(err.response?.data?.message || 'Error al actualizar barbero');
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Editar Barbero</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Nombre"
            value={nombre}
            onChange={e => setNombre(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Especialidad (opcional)"
            value={especialidad}
            onChange={e => setEspecialidad(e.target.value)}
          />
          {error && <div className="error">{error}</div>}
          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>Cancelar</button>
            <button type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditarBarberoModal;
