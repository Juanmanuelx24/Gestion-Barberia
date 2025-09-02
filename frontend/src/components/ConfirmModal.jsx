import React from 'react';
import '../styles/AdminPanel.css';

function ConfirmModal({ open, message, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="modal-overlay">
      <div className="modal-content" style={{ maxWidth: 350, textAlign: 'center' }}>
        <h3 style={{ color: '#b9935a', marginBottom: 16 }}>Confirmar acción</h3>
        <p style={{ marginBottom: 24 }}>{message}</p>
        <div className="modal-actions" style={{ justifyContent: 'center' }}>
          <button onClick={onCancel} style={{ background: '#eee', color: '#444' }}>Cancelar</button>
          <button onClick={onConfirm} style={{ background: 'linear-gradient(90deg, #ffd700 0%, #b9935a 100%)', color: '#232526' }}>Eliminar</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
