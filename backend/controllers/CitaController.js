// Actualizar una cita (PUT /api/cita/:id)
export const actualizarCita = async (req, res) => {
  try {
    const cita = await Cita.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!cita) return res.status(404).json({ message: 'Cita no encontrada' });
    res.json({ message: 'Cita actualizada exitosamente', cita });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
import { Cita } from '../models/cita.js';
import { Usuario } from '../models/usuario.js';
import { Barbero } from '../models/barbero.js';
import { Servicio } from '../models/servicio.js';
import { validationResult } from 'express-validator';

export const crearCita = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { cliente, barbero, servicio, fecha, hora } = req.body;

  try {
    // Verificar existencia del cliente del servicio o el barbero
    const usuario = await Usuario.findById(cliente);
    if (!usuario) return res.status(404).json({ message: 'Cliente no encontrado' });

    const barberoEncontrado = await Barbero.findById(barbero);
    if (!barberoEncontrado) return res.status(404).json({ message: 'Barbero no encontrado' });

    const servicioEncontrado = await Servicio.findById(servicio);
    if (!servicioEncontrado) return res.status(404).json({ message: 'Servicio no encontrado' });

    // Verificar si ya hay una cita para ese barbero en la misma fecha y hora
    const citaExistente = await Cita.findOne({ barbero, fecha, hora });
    if (citaExistente) {
      return res.status(400).json({ message: 'Ya existe una cita con este barbero en la misma fecha y hora.' });
    }

    const nuevaCita = new Cita({ cliente, barbero, servicio, fecha, hora });
    const citaGuardada = await nuevaCita.save();

    res.status(201).json({
      message: 'Cita creada exitosamente',
      cita: citaGuardada,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const obtenerCitas = async (req, res) => {
  try {
    const citas = await Cita.find()
      .populate('cliente', 'nombre correo')
      .populate('barbero', 'nombre')
      .populate('servicio', 'nombre precio');

    res.json(citas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const obtenerCitasCliente = async (req, res) => {
  const { clienteId } = req.params;

  try {
    const citas = await Cita.find({ cliente: clienteId })
      .populate('cliente', 'nombre correo')
      .populate('barbero', 'nombre')
      .populate('servicio', 'nombre precio');

    res.json(citas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const obtenerCitasBarbero = async (req, res) => {
  const { barberoId } = req.params;

  try {
    const citas = await Cita.find({ barbero: barberoId })
      .populate('cliente', 'nombre correo')
      .populate('cliente', 'nombre correo')
      .populate('servicio', 'nombre precio');

    res.json(citas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const actualizarEstadoCita = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { citaId } = req.params;
  const { estado } = req.body;

  try {
    const cita = await Cita.findByIdAndUpdate(
      citaId,
      { estado },
      { new: true }
    );

    if (!cita) return res.status(404).json({ message: 'Cita no encontrada' });

    res.json({ message: 'Estado de cita actualizado', cita });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const eliminarCita = async (req, res) => {
  const { citaId } = req.params;

  try {
    const citaEliminada = await Cita.findByIdAndDelete(citaId);

    if (!citaEliminada) return res.status(404).json({ message: 'Cita no encontrada' });

    res.json({ message: 'Cita eliminada exitosamente' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
