import { Router } from 'express';
import { login, register, logout, profile } from '../controllers/UsuarioController.js';
import { authRequired, isAdmin } from '../middleware/authMiddleware.js';
import { body } from 'express-validator';
import { obtenerUsuarios } from '../controllers/UsuarioController.js';
const router = Router();

// Validaciones para el registro
router.post(
  '/register',
  [
    body('nombre').notEmpty().withMessage('El nombre es obligatorio'),
    body('correo').isEmail().withMessage('Correo inválido'),
    body('contraseña').isLength({ min: 6 }).withMessage('La contraseña debe tener al menos 6 caracteres'),
  ],
  register
);

// Validacion para el login
router.post(
  '/login',
  [
    body('correo').isEmail().withMessage('Correo inválido'),
    body('contraseña').notEmpty().withMessage('La contraseña es obligatoria'),
  ],
  login
);

router.post('/logout', authRequired, logout);

router.get('/profile', authRequired, profile);

router.get('/usuarios', authRequired, isAdmin, obtenerUsuarios);

export default router;
