export interface Curso {
    id: number;
    nombre: string;
    docente: string;
    nivel: "Básico" | "Intermedio" | "Avanzado";
    creditos: number;
}

export type NuevoCurso = Omit<Curso, "id">;
