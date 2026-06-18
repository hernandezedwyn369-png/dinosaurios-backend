const mongoose = require("mongoose");

const DinosaurioSchema = new mongoose.Schema({
  nombre: String,
  periodo: String,
  alimentacion: String,
  altura: Number,
  imagen: String
});

module.exports = mongoose.model(
  "Dinosaurio",
  DinosaurioSchema
);