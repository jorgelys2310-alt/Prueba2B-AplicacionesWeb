let cursos = [
    {
        id: 1,
        nombre: "Aplicaciones Web",
        docente: "Jaime Sayago",
        nivel: "Intermedio",
        creditos: 4
    },
    {
        id: 2,
        nombre: "Bases de Datos",
        docente: "Julian Perez",
        nivel: "Avanzado",
        creditos: 3
    }
];

let siguienteId = 3;

// GET /api/cursos
const obtenerCursos = (req, res) => {
    res.status(200).json(cursos);
};

// GET /api/cursos/:id
const obtenerCursoPorId = (req, res) => {
    const id = Number(req.params.id);

    const curso = cursos.find((cursoActual) => cursoActual.id === id);

    if (!curso) {
        return res.status(404).json({
        mensaje: "Curso no encontrado"
        });
    }

    res.status(200).json(curso);
};

// POST /api/cursos
const crearCurso = (req, res) => {
    const { nombre, docente, nivel, creditos } = req.body;

    if (
        typeof nombre !== "string" || !nombre.trim() ||
        typeof docente !== "string" || !docente.trim() ||
        typeof nivel !== "string" || !nivel.trim() ||
        creditos === undefined
    ) {
        return res.status(400).json({
        mensaje: "Todos los campos son obligatorios"
        });
    }

    const nivelesPermitidos = ["Básico", "Intermedio", "Avanzado"];

    if (!nivelesPermitidos.includes(nivel)) {
        return res.status(400).json({
        mensaje: "El nivel debe ser Básico, Intermedio o Avanzado"
        });
    }

    const creditosConvertidos = Number(creditos);

    if (
        !Number.isInteger(creditosConvertidos) ||
        creditosConvertidos <= 0
    ) {
        return res.status(400).json({
        mensaje: "Los créditos deben ser un número entero mayor que cero"
        });
    }

    const nuevoCurso = {
        id: siguienteId++,
        nombre: nombre.trim(),
        docente: docente.trim(),
        nivel,
        creditos: creditosConvertidos
    };

    cursos.push(nuevoCurso);

    res.status(201).json(nuevoCurso);
};

// DELETE /api/cursos/:id
const eliminarCurso = (req, res) => {
    const id = Number(req.params.id);

    const indiceCurso = cursos.findIndex(
        (cursoActual) => cursoActual.id === id
    );

    if (indiceCurso === -1) {
        return res.status(404).json({
        mensaje: "Curso no encontrado"
        });
    }

    cursos.splice(indiceCurso, 1);

    res.status(204).send();
};

module.exports = {
    obtenerCursos,
    obtenerCursoPorId,
    crearCurso,
    eliminarCurso
};
