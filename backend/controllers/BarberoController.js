import { Barbero } from '../models/barbero.js';
import { validationResult } from 'express-validator';


export const crearBarbero = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { nombre, especialidad } = req.body;

  try {
    const nuevoBarbero = new Barbero({ nombre, especialidad });
    const barberoGuardado = await nuevoBarbero.save();

    res.status(201).json({
      message: 'Barbero creado exitosamente',
      barbero: barberoGuardado,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const obtenerBarberos = async (req, res) => {
  try {
    const barberos = await Barbero.find();
    res.status(200).json(barberos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const actualizarBarbero = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { id } = req.params;
  const { nombre, especialidad, estado } = req.body;

  try {
    const barberoActualizado = await Barbero.findByIdAndUpdate(
      id,
      { nombre, especialidad, estado },
      { new: true, runValidators: true }
    );

    if (!barberoActualizado) {
      return res.status(404).json({ message: 'Barbero no encontrado' });
    }

    res.status(200).json({
      message: 'Barbero actualizado exitosamente',
      barbero: barberoActualizado,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const eliminarBarbero = async (req, res) => {
  const { id } = req.params;

  try {
    const barberoEliminado = await Barbero.findByIdAndDelete(id);

    if (!barberoEliminado) {
      return res.status(404).json({ message: 'Barbero no encontrado' });
    }

    res.status(200).json({
      message: 'Barbero eliminado exitosamente',
      barbero: barberoEliminado,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
