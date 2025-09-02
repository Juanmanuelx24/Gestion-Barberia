
import { useState } from 'react';
import { register } from '../api/api.js';
import { useNavigate } from 'react-router-dom';
import '../styles/Register.css';
import { toast } from 'react-toastify';

function Register() {
  const [datos, setDatos] = useState({ nombre: '', correo: '', contraseña: '' });
  const [error, setError] = useState(null);
  const [passwordError, setPasswordError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'contraseña') {
      setPasswordError(value.length < 6 ? 'La contraseña debe tener al menos 6 caracteres' : '');
    }

    setDatos({ ...datos, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!datos.nombre || !datos.correo || !datos.contraseña) {
      setError('Todos los campos son obligatorios');
      return;
    }

    if (datos.contraseña.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      await register(datos);
      toast.success('¡Registro exitoso! Ahora puedes iniciar sesión.');
      navigate('/login');
    } catch (err) {
      console.error('Error del backend:', err.response?.data);
      if (err.response?.data?.errores) {
        const mensajes = err.response.data.errores.map(e => e.msg).join(' - ');
        setError(mensajes);
        toast.error(mensajes);
      } else {
        setError(err.response?.data?.message || 'Error al registrar');
        toast.error(err.response?.data?.message || 'Error al registrar');
      }
    }
  };

  return (
    <div className="register-container">
      <form onSubmit={handleSubmit} className="register-form">
        <h2>Formulario de registro</h2>
        {error && <p className="error">{error}</p>}

        <input
          name="nombre"
          placeholder="Nombre"
          onChange={handleChange}
        />
        <input
          name="correo"
          type="email"
          placeholder="Correo"
          onChange={handleChange}
        />
        <input
          name="contraseña"
          type="password"
          placeholder="Contraseña (mínimo 6 caracteres)"
          onChange={handleChange}
          value={datos.contraseña}
        />
        {passwordError && <p className="error">{passwordError}</p>}

        <button type="submit" disabled={passwordError !== '' || !datos.contraseña}>
          Registrarse
        </button>
      </form>
    </div>
  );
}

export default Register;
