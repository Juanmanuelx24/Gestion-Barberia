import { Servicio } from '../models/servicio.js';
import { validationResult } from 'express-validator';


export const crearServicio = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  try {
    const { nombre, descripcion, precio, duracion } = req.body;

    const nuevoServicio = new Servicio({ nombre, descripcion, precio, duracion });
    const servicioGuardado = await nuevoServicio.save();

    res.status(201).json({
      message: 'Servicio creado exitosamente',
      servicio: servicioGuardado,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const obtenerServicios = async (req, res) => {
  try {
    const servicios = await Servicio.find();
    res.status(200).json(servicios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const actualizarServicio = async (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, duracion } = req.body;

    const servicioActualizado = await Servicio.findByIdAndUpdate(
      id,
      { nombre, descripcion, precio, duracion },
      { new: true, runValidators: true }
    );

    if (!servicioActualizado) {
      return res.status(404).json({ message: 'Servicio no encontrado' });
    }

    res.status(200).json({
      message: 'Servicio actualizado exitosamente',
      servicio: servicioActualizado,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}

export const eliminarServicio = async (req, res) => {
  try {
    const { id } = req.params;
    const servicioEliminado = await Servicio.findByIdAndDelete(id);

    if (!servicioEliminado) {
      return res.status(404).json({ message: 'Servicio no encontrado' });
    }

    res.status(200).json({
      message: 'Servicio eliminado exitosamente',
      servicio: servicioEliminado,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
