import { Router } from 'express';
import {
  obtenerBarberos,
  crearBarbero,
  actualizarBarbero,
  eliminarBarbero,
} from '../controllers/BarberoController.js';

import { body } from 'express-validator';
import { authRequired, isAdmin } from '../middleware/authMiddleware.js';

const router = Router();

// Validaciones
const validarBarbero = [
  body('nombre').notEmpty().withMessage('El nombre del barbero es obligatorio'),
  body('especialidad').optional().isString().withMessage('Especialidad debe ser texto'),
];

const validarActualizacion = [
  body('nombre').optional().isString().withMessage('Nombre inválido'),
  body('especialidad').optional().isString().withMessage('Especialidad inválida'),
  body('estado').optional().isBoolean().withMessage('Estado debe ser booleano'),
];

router.get('/barbero', obtenerBarberos);
router.post('/barbero', authRequired, isAdmin, validarBarbero, crearBarbero);
router.put('/barbero/:id', authRequired, isAdmin, validarActualizacion, actualizarBarbero);
router.delete('/barbero/:id', authRequired, isAdmin, eliminarBarbero);

export default router;
