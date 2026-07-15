import { useCallback, useEffect, useState } from "react";
import axios from "axios";

import type { Curso, NuevoCurso } from "../types/Curso";

import {
    obtenerCursos,
    crearCurso as crearCursoService,
    eliminarCurso as eliminarCursoService
} from "../services/cursoService";

export const useCursos = () => {
    const [cursos, setCursos] = useState<Curso[]>([]);
    const [cargando, setCargando] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const cargarCursos = useCallback(async () => {
        try {
        setCargando(true);
        setError(null);

        const datos = await obtenerCursos();

        setCursos(datos);
        } catch {
        setError(
            "No se pudieron obtener los cursos. Verifique que el backend esté ejecutándose."
        );
        } finally {
        setCargando(false);
        }
    }, []);

    const agregarCurso = async (
        nuevoCurso: NuevoCurso
    ): Promise<boolean> => {
        try {
        setError(null);

        const cursoCreado = await crearCursoService(nuevoCurso);

        setCursos((cursosActuales) => [
            ...cursosActuales,
            cursoCreado
        ]);

        return true;
        } catch (errorDesconocido) {
        if (axios.isAxiosError(errorDesconocido)) {
            setError(
            errorDesconocido.response?.data?.mensaje ??
                "No se pudo registrar el curso."
            );
        } else {
            setError("Ocurrió un error inesperado.");
        }

        return false;
        }
    };

    const borrarCurso = async (id: number): Promise<void> => {
        try {
        setError(null);

        await eliminarCursoService(id);

        setCursos((cursosActuales) =>
            cursosActuales.filter((curso) => curso.id !== id)
        );
        } catch (errorDesconocido) {
        if (axios.isAxiosError(errorDesconocido)) {
            setError(
            errorDesconocido.response?.data?.mensaje ??
                "No se pudo eliminar el curso."
            );
        } else {
            setError("Ocurrió un error inesperado.");
        }
        }
    };

    useEffect(() => {
        cargarCursos();
    }, [cargarCursos]);

    return {
        cursos,
        cargando,
        error,
        cargarCursos,
        agregarCurso,
        borrarCurso
    };
};