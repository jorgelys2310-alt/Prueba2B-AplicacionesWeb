import axios from "axios";
import type { Curso, NuevoCurso } from "../types/Curso";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
    headers: {
        "Content-Type": "application/json"
    }
});

export const obtenerCursos = async (): Promise<Curso[]> => {
    const respuesta = await api.get<Curso[]>("/cursos");
    return respuesta.data;
};

export const crearCurso = async (
    nuevoCurso: NuevoCurso
): Promise<Curso> => {
    const respuesta = await api.post<Curso>("/cursos", nuevoCurso);
    return respuesta.data;
};

export const eliminarCurso = async (id: number): Promise<void> => {
    await api.delete(`/cursos/${id}`);
};