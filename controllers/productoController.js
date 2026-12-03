const Producto = require("../models/Producto");

//get - obtener todos los productos
const getAll = async (req, res) => {
    try {
        const productos = await Producto.find();
        res.json(productos);
    } catch (error) {
        console.error("error al obtener productos: ", error); //para la consola
        res.status(500).json({ mensaje: "Error al obtener los productos" }); //ára el postman
    }
};

//getById - un unico producto
const getById = async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id);
        if (!producto) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }
        res.json(producto);
    } catch (error) {
        res.status(400).json({ mensaje: "ID no valido" });
    }
};

//getById - un unico producto
const create = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body || {};
        const newProducto = await Producto.create({
            nombre,
            descripcion,
            precio,
        });
        res.status(201).json(newProducto);
    } catch (error) {
        errorNoFound(error, res);
    }
};

//getById - un unico producto
const update = async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body || {};
        //validaciones
        if (camposVacios({ nombre, descripcion, precio })) {
            return res
                .status(400)
                .json({ mensaje: "NO pueden haber campos vacios" });
        }

        const productoUpdate = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio },
            { new: true, runValidators: true },
        );

        if (!productoUpdate) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }
        res.json(productoUpdate);
    } catch (error) {
        errorNoFound(error, res);
    }
};

//getById - un unico producto
const eliminar = async (req, res) => {
    try {
        const eliminado = await Producto.findByIdAndDelete(req.params.id);

        if (!eliminado) {
            return res.status(404).json({ mensaje: "Producto no encontrado" });
        }

        res.json({
            mensaje: "Producto eliminado",
            producto: eliminado,
        });
    } catch (error) {
        errorNoFound(error, res);
    }
};

//funciones extras y eso
function errorNoFound(error, res) {
    console.error(error);
    if (error.name === "CastError" || error.name === "ValidationError") {
        return res.status(400).json({ mensaje: error.message });
    }
    res.status(500).json({ mensaje: "Error del servidor" });
}

function camposVacios(obj) {
    if (
        obj === null ||
        obj === undefined ||
        (typeof obj === "string" && obj.trim() === "")
    ) {
        return true;
    }
    if (Array.isArray(obj)) {
        return obj.length === 0 || obj.some((i) => camposVacios(i));
    }
    if (typeof obj === "object") {
        const valores = Object.values(obj);
        return valores.length === 0 || valores.some((v) => camposVacios(v));
    }
    return false;
}

module.exports = {
    getAll,
    getById,
    update,
    create,
    eliminar,
};
