import { useState } from "react";
import type { FormEvent } from "react";

import type { NuevoCurso } from "../types/Curso";

interface CursoFormProps {
    onRegistrar: (curso: NuevoCurso) => Promise<boolean>;
    }

    const formularioInicial: NuevoCurso = {
    nombre: "",
    docente: "",
    nivel: "Básico",
    creditos: 1
    };

    export const CursoForm = ({
    onRegistrar
    }: CursoFormProps) => {
    const [formulario, setFormulario] =
        useState<NuevoCurso>(formularioInicial);

    const [enviando, setEnviando] = useState(false);

    const manejarCambio = (
        evento: React.ChangeEvent<
        HTMLInputElement | HTMLSelectElement
        >
    ) => {
        const { name, value } = evento.target;

        setFormulario((formularioActual) => ({
        ...formularioActual,
        [name]: name === "creditos" ? Number(value) : value
        }));
    };

    const manejarEnvio = async (
        evento: FormEvent<HTMLFormElement>
    ) => {
        evento.preventDefault();

        if (!formulario.nombre.trim()) {
            alert("Ingrese el nombre del curso.");
            return;
        }

        if (!formulario.docente.trim()) {
            alert("Ingrese el nombre del docente.");
            return;
        }

        if (formulario.creditos <= 0) {
            alert("Los créditos deben ser mayores que cero.");
            return;
        }

        setEnviando(true);

        const registrado = await onRegistrar({
            ...formulario,
            nombre: formulario.nombre.trim(),
            docente: formulario.docente.trim()
        });

        setEnviando(false);

        if (registrado) {
            setFormulario(formularioInicial);
        }
    };

    return (
        <form className="curso-formulario" onSubmit={manejarEnvio}>
        <h2>Registrar nuevo curso</h2>

        <div className="campo">
            <label htmlFor="nombre">Nombre del curso</label>

            <input
            id="nombre"
            name="nombre"
            type="text"
            value={formulario.nombre}
            onChange={manejarCambio}
            placeholder="Ej. Programación Web"
            required
            />
        </div>

        <div className="campo">
            <label htmlFor="docente">Docente responsable</label>

            <input
            id="docente"
            name="docente"
            type="text"
            value={formulario.docente}
            onChange={manejarCambio}
            placeholder="Ej. Ana Pérez"
            required
            />
        </div>

        <div className="campo">
            <label htmlFor="nivel">Nivel</label>

            <select
            id="nivel"
            name="nivel"
            value={formulario.nivel}
            onChange={manejarCambio}
            >
            <option value="Básico">Básico</option>
            <option value="Intermedio">Intermedio</option>
            <option value="Avanzado">Avanzado</option>
            </select>
        </div>

        <div className="campo">
            <label htmlFor="creditos">Número de créditos</label>

            <input
            id="creditos"
            name="creditos"
            type="number"
            min="1"
            value={formulario.creditos}
            onChange={manejarCambio}
            required
            />
        </div>

        <button
            className="boton-registrar"
            type="submit"
            disabled={enviando}
        >
            {enviando ? "Registrando..." : "Registrar curso"}
        </button>
        </form>
    );
};