// routes/Servicio.js
import { Router } from 'express';
import {
  crearServicio,
  obtenerServicios,
  actualizarServicio,
  eliminarServicio,
} from '../controllers/servicioController.js';

import { authRequired, isAdmin } from '../middleware/authMiddleware.js';

const router = Router();

// Validacion para que el admin solo pueda editar eliminar o crear un servicio
router.post('/servicio', authRequired, isAdmin, crearServicio);
router.get('/servicio', obtenerServicios); // Pública
router.put('/servicio/:id', authRequired, isAdmin, actualizarServicio);
router.delete('/servicio/:id', authRequired, isAdmin, eliminarServicio);

export default router;
