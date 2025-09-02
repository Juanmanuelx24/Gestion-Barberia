import axios from 'axios';

console.log('API Base URL:', import.meta.env.VITE_API_URL);

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});
export const updateCita = async (citaId, cita) => {
  const res = await API.put(`/cita/${citaId}`, cita);
  return res.data;
};

export const getUsuarios = async () => {
  const res = await API.get('/usuarios');
  return res.data;
};

export const getServicios = async () => {
  const res = await API.get('/servicio');
  return res.data;
};
export const createCita = async (cita) => {
  const res = await API.post('/cita', cita);
  return res.data;
};
export const getCitas = async () => {
  const res = await API.get('/cita');
  return res.data;
};
export const deleteBarbero = async (barberoId) => {
  const res = await API.delete(`/barbero/${barberoId}`);
  return res.data;
};
export const getBarberos = async () => {
  const res = await API.get('/barbero');
  return res.data;
};

export const createBarbero = async (barbero) => {
  const res = await API.post('/barbero', barbero);
  return res.data;
};
export const updateBarbero = async (barberoId, barbero) => {
  const res = await API.put(`/barbero/${barberoId}`, barbero);
  return res.data;
};
export const getCitasUsuario = async (clienteId) => {
  const res = await API.get(`/cita/cliente/${clienteId}`);
  return res.data;
};

export const deleteCita = async (citaId) => {
  const res = await API.delete(`/cita/${citaId}`);
  return res.data;
};

export const updateEstadoCita = async (citaId, estado) => {
  const res = await API.put(`/cita/estado/${citaId}`, { estado });
  return res.data;
};

export const login = async (datos) => {
  const res = await API.post('/login', datos);
  return res.data;
};

export const register = async (datos) => {
  const res = await API.post('/register', datos);
  return res.data;
};

export const logout = async () => {
  const res = await API.post('/logout');
  return res.data;
};

export const profile = async () => {
  const res = await API.get('/profile');
  return res.data;
};

export const createServicio = async (servicio) => {
  const res = await API.post('/servicio', servicio);
  return res.data;
};

export const updateServicio = async (servicioId, servicio) => {
  const res = await API.put(`/servicio/${servicioId}`, servicio);
  return res.data;
};

export const deleteServicio = async (servicioId) => {
  const res = await API.delete(`/servicio/${servicioId}`);
  return res.data;
};

export default API;
