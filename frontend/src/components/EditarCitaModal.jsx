
import React, { useState, useEffect } from 'react';
import { updateCita } from '../api/api';
import { toast } from 'react-toastify';

function EditarCitaModal({ open, onClose, onSuccess, cita, barberos, servicios }) {
  const [barbero, setBarbero] = useState(cita?.barbero?._id || '');
  const [servicio, setServicio] = useState(cita?.servicio?._id || '');
  const [fecha, setFecha] = useState(cita?.fecha ? cita.fecha.slice(0,10) : '');
  const [hora, setHora] = useState(cita?.hora || '');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (cita) {
      setBarbero(cita.barbero?._id || '');
      setServicio(cita.servicio?._id || '');
      setFecha(cita.fecha ? cita.fecha.slice(0,10) : '');
      setHora(cita.hora || '');
    }
  }, [cita]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const fechaISO = fecha && hora ? `${fecha}T${hora}` : '';
      await updateCita(cita._id, { barbero, servicio, fecha: fechaISO, hora });
      toast.success('Cita editada correctamente.');
      if (onSuccess) onSuccess();
      document.dispatchEvent(new CustomEvent('refreshCitas'));
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Error al editar cita');
      toast.error(err.response?.data?.message || 'Error al editar cita');
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Editar Cita</h3>
        <form onSubmit={handleSubmit}>
          <div className="custom-select-wrapper">
            <select className="custom-select" value={barbero} onChange={e => setBarbero(e.target.value)} required>
              <option value="">Selecciona barbero</option>
              {barberos.map(b => <option key={b._id} value={b._id}>{b.nombre}</option>)}
            </select>
          </div>
          <div className="custom-select-wrapper">
            <select className="custom-select" value={servicio} onChange={e => setServicio(e.target.value)} required>
              <option value="">Selecciona servicio</option>
              {servicios.map(s => <option key={s._id} value={s._id}>{s.nombre}</option>)}
            </select>
          </div>
          <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} required />
          <input type="time" value={hora} onChange={e => setHora(e.target.value)} required />
          {error && <div className="error">{error}</div>}
          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>Cancelar</button>
            <button type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Guardar cambios'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditarCitaModal;
