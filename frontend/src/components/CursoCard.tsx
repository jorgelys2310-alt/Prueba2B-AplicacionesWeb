import type { Curso } from "../types/Curso";

interface CursoCardProps {
    curso: Curso;
    onEliminar: (id: number) => void;
    }

    export const CursoCard = ({
        curso,
        onEliminar
    }: CursoCardProps) => {
    const confirmarEliminacion = () => {
        const confirmado = window.confirm(
            `¿Está seguro de eliminar el curso "${curso.nombre}"?`
        );

        if (confirmado) {
            onEliminar(curso.id);
        }
    };

    return (
        <article className="curso-card">
        <div className="curso-card__encabezado">
            <h3>{curso.nombre}</h3>
            <span className="curso-id">#{curso.id}</span>
        </div>

        <p>
            <strong>Docente:</strong> {curso.docente}
        </p>

        <p>
            <strong>Nivel:</strong> {curso.nivel}
        </p>

        <p>
            <strong>Créditos:</strong> {curso.creditos}
        </p>

        <button
            className="boton-eliminar"
            type="button"
            onClick={confirmarEliminacion}
        >
            Eliminar curso
        </button>
        </article>
    );
};