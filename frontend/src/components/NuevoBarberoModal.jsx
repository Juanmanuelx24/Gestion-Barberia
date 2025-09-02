
import React, { useState } from 'react';
import { createBarbero } from '../api/api';
import { toast } from 'react-toastify';

function NuevoBarberoModal({ open, onClose, onSuccess }) {
  const [nombre, setNombre] = useState('');
  const [especialidad, setEspecialidad] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await createBarbero({ nombre, especialidad });
      setNombre('');
      setEspecialidad('');
      toast.success('Barbero creado correctamente.');
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear barbero');
      toast.error(err.response?.data?.message || 'Error al crear barbero');
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Nuevo Barbero</h3>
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
            <button type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Crear'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NuevoBarberoModal;
