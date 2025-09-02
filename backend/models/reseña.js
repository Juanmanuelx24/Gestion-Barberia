import mongoose from 'mongoose';

const reseñaSchema = new mongoose.Schema({
    cita: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Cita', 
      required: true,
    },
    calificacion: {
      type: Number,
      min: 1,
      max: 10,
      required: true,
    },
    comentario: {
      type: String,
      trim: true,
    },
  }, {
    timestamps: true,
  });
  
  export const Reseña = mongoose.model('Reseña', reseñaSchema);
  