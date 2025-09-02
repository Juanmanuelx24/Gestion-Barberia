import mongoose from 'mongoose';

const servicioSchema = new mongoose.Schema({
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    descripcion: {
      type: String,
      trim: true,
    },
    precio: {
      type: Number,
      required: true,
    },
    duracion: {
      type: Number,
      required: true,
    },
  }, {
    timestamps: true,
  });
  
  export const Servicio = mongoose.model('Servicio', servicioSchema);
  