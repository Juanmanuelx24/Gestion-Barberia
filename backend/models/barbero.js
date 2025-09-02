import mongoose from 'mongoose';

const barberoSchema = new mongoose.Schema({
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    especialidad: {
      type: String,
      trim: true,
    },
    estado: {
      type: Boolean,
      default: true, 
    },
  }, {
    timestamps: true,
  });
  
  export const Barbero = mongoose.model('Barbero', barberoSchema);
  