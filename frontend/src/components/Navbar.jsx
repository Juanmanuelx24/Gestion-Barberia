
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';
import { useAuth } from '../context/useAuth';

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Scroll a la sección correspondiente en el dashboard de usuario
  const handleNavSection = (section) => {
    if (window.location.pathname === '/dashboard') {
      // Espera a que el DOM esté listo
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      navigate('/dashboard');
      setTimeout(() => {
        const el = document.getElementById(section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 400);
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span>Faded Cuts</span>
      </div>
      <ul className="navbar-links">
        {!user && (
          <>
            <li><Link to="/login" className="navbar-link-btn">Login</Link></li>
            <li><Link to="/register" className="navbar-link-btn">Registro</Link></li>
          </>
        )}
        {user && user.rol?.toLowerCase() === 'admin' ? (
          <li>
            <button onClick={logout} className="btn-logout">Cerrar sesión</button>
          </li>
        ) : user && (
          <>
            <li><button className="navbar-btn-link" onClick={() => handleNavSection('servicios-section')}>Servicios</button></li>
            <li><button className="navbar-btn-link" onClick={() => handleNavSection('citas-section')}>Citas</button></li>
            <li><button className="navbar-btn-link" onClick={() => handleNavSection('barberos-section')}>Barberos</button></li>
            <li>
              <button onClick={logout} className="btn-logout">Cerrar sesión</button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
