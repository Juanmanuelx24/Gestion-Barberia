import { Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProfile } from '../api/api.js';

function ProtectedRoute({ children }) {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProfile()
      .then(() => setAuth(true))
      .catch(() => setAuth(false))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Verificando...</p>;

  return auth ? children : <Navigate to="/login" />;
}

export default ProtectedRoute;