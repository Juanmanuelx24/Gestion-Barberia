import mongoose from 'mongoose';

const citaSchema = new mongoose.Schema({
    cliente: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Usuario', 
      required: true,
    },
    barbero: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Barbero', 
      required: true,
    },
    servicio: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Servicio', 
      required: true,
    },
    fecha: {
      type: Date,
      required: true,
    },
    hora: {
      type: String,
      required: true,
    },
    estado: {
      type: String,
      enum: ['Pendiente', 'Confirmada', 'Cancelada', 'Completada'],
      default: 'Pendiente',
    },
  }, {
    timestamps: true,
  });
  
  export const Cita = mongoose.model('Cita', citaSchema);
  