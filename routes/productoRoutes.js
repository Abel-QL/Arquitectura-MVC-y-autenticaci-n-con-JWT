const express = require("express");
const route = express.Router();
const verificarToken = require("../middlewares/auth");

const {
    getAll,
    getById,
    update,
    create,
    eliminar,
} = require("../controllers/productoController");

//rutas
route.get("/", getAll);
route.get("/:id", getById); //por idÍ

//rutas "privadas"
route.put("/:id", verificarToken, update);
route.post("/", verificarToken, create);
route.delete("/:id", verificarToken, eliminar);

module.exports = route;
