

import { login } from '../api/api';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';
import { useAuth } from '../context/useAuth';
import { toast } from 'react-toastify';


function Login() {
  const [datos, setDatos] = useState({ correo: '', contraseña: '' });
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login: loginContext } = useAuth();

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // El backend debe devolver el usuario y su rol
      const res = await login(datos);
      loginContext(res.user);
      toast.success('¡Bienvenido! Has iniciado sesión correctamente.');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error al iniciar sesión');
      toast.error(err.response?.data?.message || 'Error al iniciar sesión');
    }
  };

  return (
    <div className="login-container">
      <form onSubmit={handleSubmit} className="login-form">
        <h2>Iniciar sesión</h2>
        {error && <p className="error">{error}</p>}
        <input name="correo" type="email" placeholder="Correo" onChange={handleChange} />
        <input name="contraseña" type="password" placeholder="Contraseña" onChange={handleChange} />
        <button type="submit">Entrar</button>
        <div className="register-link">
          ¿No tienes cuenta?{' '}
          <a href="/register">Regístrate aquí</a>
        </div>
      </form>
    </div>
  );
}

export default Login;

