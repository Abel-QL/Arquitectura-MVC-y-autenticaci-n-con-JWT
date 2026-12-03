const mongoose = require("mongoose");
//esqyema de los usaurios
const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true },
    password: { type: String, required: true },
});

module.exports = mongoose.model("Usuario", usuarioSchema);
