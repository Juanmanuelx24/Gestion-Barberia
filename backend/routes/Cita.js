import express from 'express';
import {
  crearCita,
  obtenerCitas,
  obtenerCitasCliente,
  obtenerCitasBarbero,
  actualizarEstadoCita,
  eliminarCita,
  actualizarCita
} from '../controllers/CitaController.js';

import { body } from 'express-validator';

const router = express.Router();

// Validaciones para crear cita
const validarCita = [
  body('cliente').notEmpty().withMessage('El cliente es obligatorio'),
  body('barbero').notEmpty().withMessage('El barbero es obligatorio'),
  body('servicio').notEmpty().withMessage('El servicio es obligatorio'),
  body('fecha').isISO8601().withMessage('La fecha debe tener un formato válido'),
  body('hora').notEmpty().withMessage('La hora es obligatoria'),
];

const validarEstado = [
  body('estado')
    .isIn(['Pendiente', 'Confirmada', 'Cancelada', 'Completada'])
    .withMessage('Estado inválido'),
];

// Rutas
router.post('/cita', validarCita, crearCita);
router.get('/cita', obtenerCitas);
router.get('/cita/cliente/:clienteId', obtenerCitasCliente);
router.get('/cita/barbero/:barberoId', obtenerCitasBarbero);
router.put('/cita/estado/:citaId', validarEstado, actualizarEstadoCita);

router.put('/cita/:id', actualizarCita);
router.delete('/cita/:citaId', eliminarCita);

export default router;
