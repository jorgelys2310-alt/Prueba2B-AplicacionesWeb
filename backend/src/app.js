const express = require("express");
const cors = require("cors");

const cursoRoutes = require("./routes/cursoRoutes");

const app = express();
const PORT = 3000;

// Permite peticiones desde el frontend
app.use(cors());

// Permite recibir JSON en el cuerpo de las peticiones
app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        mensaje: "API REST de gestión de cursos funcionando"
    });
});

app.use("/api/cursos", cursoRoutes);

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});