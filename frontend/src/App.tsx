import "./App.css";

import { CursoForm } from "./components/CursoForm";
import { CursoList } from "./components/CursoList";
import { useCursos } from "./hooks/useCursos";

function App() {
  const {
    cursos,
    cargando,
    error,
    cargarCursos,
    agregarCurso,
    borrarCurso
  } = useCursos();

  return (
    <main className="contenedor">
      <header className="encabezado">
        <p>Escuela Politécnica Nacional</p>
        <h1>Gestión de cursos</h1>
      </header>

      <CursoForm onRegistrar={agregarCurso} />

      <section className="seccion-cursos">
        <div className="titulo-listado">
          <div>
            <h2>Cursos registrados</h2>
            <p>
              Total de cursos: <strong>{cursos.length}</strong>
            </p>
          </div>

          <button
            className="boton-actualizar"
            type="button"
            onClick={cargarCursos}
            disabled={cargando}
          >
            Actualizar
          </button>
        </div>

        {error && (
          <div className="mensaje-error">
            <p>{error}</p>

            <button type="button" onClick={cargarCursos}>
              Intentar nuevamente
            </button>
          </div>
        )}

        {cargando ? (
          <div className="mensaje-carga">
            Cargando cursos...
          </div>
        ) : (
          <CursoList
            cursos={cursos}
            onEliminar={borrarCurso}
          />
        )}
      </section>
    </main>
  );
}

export default App;