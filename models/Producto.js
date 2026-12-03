//esquema de los productos

const mongoose = require("mongoose");
const productoSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: [true, "El nombre es obligatoria"],
    trim: true,
  },
  descripcion: {
    type: String,
    required: [true, "La descripcion es obligatoria"],
    trim: true,
  },
  precio: {
    type: Number,
    required: [true, "El precio es obligatorio"],
    min: [0, "Precio mayor a 0"],
  },
});

module.exports = mongoose.model("Producto", productoSchema);
