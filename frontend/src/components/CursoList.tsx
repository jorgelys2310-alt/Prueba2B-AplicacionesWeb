import type { Curso } from "../types/Curso";
import { CursoCard } from "./CursoCard";

interface CursoListProps {
    cursos: Curso[];
    onEliminar: (id: number) => void;
}

export const CursoList = ({
    cursos,
    onEliminar
}: CursoListProps) => {
    if (cursos.length === 0) {
        return (
        <div className="mensaje-vacio">
            No existen cursos registrados.
        </div>
        );
    }

    return (
        <section className="curso-lista">
        {cursos.map((curso) => (
            <CursoCard
            key={curso.id}
            curso={curso}
            onEliminar={onEliminar}
            />
        ))}
        </section>
    );
};