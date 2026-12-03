const jwt = require("jsonwebtoken");
//  verifica el token JWT
const verificarToken = (req, res, next) => {
    const encabezado = req.headers.authorization;
    //valida si el token no es ingresado
    if (!encabezado || !encabezado.startsWith("Bearer ")) {
        return res
            .status(401)
            .json({ mensaje: "Acceso denegado. Token no proporcionado" });
    }

    const token = encabezado.split(" ")[1];

    try {
        const decodificado = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = decodificado;
        next();
    } catch (error) {
        return res.status(401).json({ mensaje: "Token inválido o expirado" });
    }
};

module.exports = verificarToken;
