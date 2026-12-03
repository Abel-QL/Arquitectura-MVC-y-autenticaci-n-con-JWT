const express = require("express");
const mongoose = require("mongoose");
const app = express();

process.loadEnvFile(".env");
app.use(express.json());

//conexion a la DB
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => console.log("Conectado a mongoDB"))
    .catch((error) => console.error("Error al conectar con MONGO DB", error));

//rutas
app.use("/productos", require("./routes/productoRoutes"));
app.use("/auth", require("./routes/authRoutes"));

//puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`SERVIDOR EJECUTANDOSE EN http://localhost:${PORT}`);
});
