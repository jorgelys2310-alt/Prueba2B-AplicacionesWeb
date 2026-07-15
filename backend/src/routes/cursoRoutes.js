const express = require("express");

const {
    obtenerCursos,
    obtenerCursoPorId,
    crearCurso,
    eliminarCurso
} = require("../controllers/cursoController");

const router = express.Router();

router.get("/", obtenerCursos);
router.get("/:id", obtenerCursoPorId);
router.post("/", crearCurso);
router.delete("/:id", eliminarCurso);

module.exports = router;