
import React, { useState, useEffect } from 'react';
import { createCita } from '../api/api';
import { useAuth } from '../context/useAuth';
import { toast } from 'react-toastify';

function NuevaCitaModal({ open, onClose, onSuccess, barberos, servicios, clientes }) {
  const { user } = useAuth();
  const clienteId = user?.id || user?._id || (clientes[0]?.id || clientes[0]?._id || '');
  const [barbero, setBarbero] = useState('');
  const [servicio, setServicio] = useState('');
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // Si cambia el usuario autenticado, actualiza el clienteId
  useEffect(() => {
    // No es necesario setCliente, solo usamos clienteId directamente
  }, [user]);

  if (!open) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);
    try {
      // Unir fecha y hora en formato ISO8601
      const fechaISO = fecha && hora ? `${fecha}T${hora}` : '';
      const payload = { cliente: clienteId, barbero, servicio, fecha: fechaISO, hora };
      await createCita(payload);
      setBarbero(''); setServicio(''); setFecha(''); setHora('');
      toast.success('Cita creada correctamente.');
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onSuccess();
        onClose();
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Error al crear cita');
      toast.error(err.response?.data?.message || 'Error al crear cita');
    }
    setLoading(false);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Nueva Cita</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" value={clientes[0]?.nombre || user?.nombre || ''} disabled style={{marginBottom:8}} />
          <div className="custom-select-wrapper">
            <select className="custom-select" value={barbero} onChange={e => setBarbero(e.target.value)} required>
              <option value="">Selecciona barbero</option>
              {barberos.map(b => <option key={b._id} value={b._id}>{b.nombre}</option>)}
            </select>
          </div>
          <div className="custom-select-wrapper">
            <select className="custom-select" value={servicio} onChange={e => setServicio(e.target.value)} required>
              <option value="">Selecciona servicio</option>
              {servicios.map(s => (
                <option key={s._id} value={s._id}>
                  {s.nombre} {s.precio != null ? `- ${s.precio.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 })}` : ''}
                </option>
              ))}
            </select>
          </div>
          <input type="date" value={fecha} onChange={e => setFecha(e.target.value)} required />
          <input type="time" value={hora} onChange={e => setHora(e.target.value)} required />
          {error && <div className="error">{error}</div>}
          {success && <div className="success" style={{color:'green',marginBottom:8}}>Reserva creada con éxito</div>}
          <div className="modal-actions">
            <button type="button" onClick={onClose} disabled={loading}>Cancelar</button>
            <button type="submit" disabled={loading}>{loading ? 'Guardando...' : 'Crear'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NuevaCitaModal;
