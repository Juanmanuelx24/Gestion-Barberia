


import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import { useAuth } from './context/useAuth';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Servicios from './pages/Servicios';
/* import Citas from './pages/Citas';
import Barberos from './pages/Barberos'; */
import { AuthProvider } from "./context/AuthContext.jsx";
import UserDashboard from './pages/UserDashboard';




function AppContent() {
  const { user } = useAuth();
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Login />} />
        <Route path="*" element={<Login />} />
        <Route path="/dashboard" element={user ? (user.rol?.toLowerCase() === 'admin' ? <Dashboard /> : <UserDashboard />) : <Login />} />
        <Route path="/servicios" element={user ? <Servicios /> : <Login />} />
        {/* <Route path="/citas" element={user ? <Citas /> : <Login />} />
        <Route path="/barberos" element={user ? <Barberos /> : <Login />} /> */}
      </Routes>
      <ToastContainer position="top-right" autoClose={2500} hideProgressBar={false} newestOnTop closeOnClick pauseOnFocusLoss draggable pauseOnHover theme="colored" />
    </BrowserRouter>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
