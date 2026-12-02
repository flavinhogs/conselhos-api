
const mongoose = require('mongoose');

const conselhoSchema = new mongoose.Schema(
  {
    titulo: {
      type: String,
      required: true,
      trim: true
    },

    texto: {
      type: String,
      required: true,
      trim: true
    },

    categoria: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Conselho = mongoose.model('Conselho', conselhoSchema);

module.exports = Conselho;
