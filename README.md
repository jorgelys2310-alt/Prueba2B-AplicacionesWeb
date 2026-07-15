# Sistema de Gestión de Cursos

El sistema permite gestionar cursos académicos mediante una aplicación frontend desarrollada con React y TypeScript, conectada a una API REST construida con Node.js y Express.js.

La aplicación permite:

- Consultar todos los cursos registrados.
- Registrar nuevos cursos.
- Eliminar cursos existentes.
- Consultar un curso específico por su identificador.
- Mostrar mensajes de carga.
- Mostrar mensajes de error.
- Actualizar automáticamente la interfaz después de registrar o eliminar un curso.

---

## Tecnologías utilizadas

### Backend

- Node.js
- Express.js
- CORS
- Nodemon
- JavaScript
- API REST
- Datos almacenados en memoria

### Frontend

- React
- TypeScript
- Vite
- Axios
- React Hooks
- CSS

---

## Estructura del proyecto

```text
prueba-aplicaciones-web/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── cursoController.js
│   │   ├── routes/
│   │   │   └── cursoRoutes.js
│   │   └── app.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── CursoCard.tsx
│   │   │   ├── CursoList.tsx
│   │   │   └── CursoForm.tsx
│   │   ├── hooks/
│   │   │   └── useCursos.ts
│   │   ├── services/
│   │   │   └── cursoService.ts
│   │   ├── types/
│   │   │   └── Curso.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

---

## Entidad Curso

La aplicación trabaja con la entidad `Curso`, que contiene los siguientes campos:

| Campo | Tipo | Descripción |
|---|---|---|
| `id` | number | Identificador único del curso |
| `nombre` | string | Nombre del curso |
| `docente` | string | Nombre del docente responsable |
| `nivel` | string | Nivel del curso: Básico, Intermedio o Avanzado |
| `creditos` | number | Número de créditos del curso |

Ejemplo:

```json
{
  "id": 1,
  "nombre": "Aplicaciones Web",
  "docente": "Jaime Sayago",
  "nivel": "Intermedio",
  "creditos": 4
}
```

---

# Instalación y ejecución

## Requisitos previos

Para ejecutar el proyecto se necesita tener instalado:

- Node.js
- npm
- Visual Studio Code o cualquier editor de código
- Navegador web moderno

Para comprobar que Node.js y npm están instalados, ejecutar:

```bash
node --version
npm --version
```

---

## Ejecutar el backend

Abrir una terminal y ubicarse en la carpeta del backend:

```bash
cd backend
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el servidor en modo desarrollo:

```bash
npm run dev
```

También se puede ejecutar en modo normal:

```bash
npm start
```

El backend estará disponible en:

```text
http://localhost:3000
```

La API de cursos estará disponible en:

```text
http://localhost:3000/api/cursos
```

Al ejecutar correctamente el backend se mostrará en la terminal:

```text
Servidor ejecutándose en http://localhost:3000
```

---

## Ejecutar el frontend

Abrir una segunda terminal y ubicarse en la carpeta del frontend:

```bash
cd frontend
```

Instalar las dependencias:

```bash
npm install
```

Ejecutar el proyecto:

```bash
npm run dev
```

Vite mostrará una dirección similar a:

```text
http://localhost:5173
```

Abrir esa dirección en el navegador.

Es importante mantener ejecutándose al mismo tiempo:

- El backend en el puerto `3000`.
- El frontend en el puerto `5173`.

---

# Endpoints de la API REST

## Listar todos los cursos

```http
GET /api/cursos
```

Dirección completa:

```text
http://localhost:3000/api/cursos
```

Respuesta exitosa:

```http
200 OK
```

Ejemplo de respuesta:

```json
[
  {
    "id": 1,
    "nombre": "Aplicaciones Web",
    "docente": "Jaime Sayago",
    "nivel": "Intermedio",
    "creditos": 4
  },
  {
    "id": 2,
    "nombre": "Bases de Datos",
    "docente": "María Pérez",
    "nivel": "Avanzado",
    "creditos": 3
  }
]
```

---

## Consultar un curso por ID

```http
GET /api/cursos/:id
```

Ejemplo:

```text
http://localhost:3000/api/cursos/1
```

Respuesta exitosa:

```http
200 OK
```

Ejemplo de respuesta:

```json
{
  "id": 1,
  "nombre": "Aplicaciones Web",
  "docente": "Jaime Sayago",
  "nivel": "Intermedio",
  "creditos": 4
}
```

Cuando el curso no existe:

```http
404 Not Found
```

Ejemplo de respuesta:

```json
{
  "mensaje": "Curso no encontrado"
}
```

---

## Registrar un nuevo curso

```http
POST /api/cursos
```

Dirección completa:

```text
http://localhost:3000/api/cursos
```

Cuerpo de la petición:

```json
{
  "nombre": "Inteligencia Artificial",
  "docente": "Carlos López",
  "nivel": "Avanzado",
  "creditos": 4
}
```

Respuesta exitosa:

```http
201 Created
```

Ejemplo de respuesta:

```json
{
  "id": 3,
  "nombre": "Inteligencia Artificial",
  "docente": "Carlos López",
  "nivel": "Avanzado",
  "creditos": 4
}
```

Todos los campos son obligatorios.

Los niveles permitidos son:

- Básico
- Intermedio
- Avanzado

Los créditos deben ser un número entero mayor que cero.

Cuando faltan campos obligatorios:

```http
400 Bad Request
```

Ejemplo:

```json
{
  "mensaje": "Todos los campos son obligatorios"
}
```

---

## Eliminar un curso

```http
DELETE /api/cursos/:id
```

Ejemplo:

```text
http://localhost:3000/api/cursos/1
```

Respuesta exitosa:

```http
204 No Content
```

Cuando el curso no existe:

```http
404 Not Found
```

Ejemplo de respuesta:

```json
{
  "mensaje": "Curso no encontrado"
}
```

---

# Funcionalidades del frontend

## Listado de cursos

El frontend obtiene los cursos desde la API mediante una petición `GET`.

Los cursos se muestran mediante componentes reutilizables.

Cada curso presenta:

- Nombre.
- Docente.
- Nivel.
- Créditos.
- Identificador.
- Botón para eliminar.

---

## Registro de cursos

El formulario permite ingresar:

- Nombre del curso.
- Docente responsable.
- Nivel.
- Número de créditos.

Cuando el curso se registra correctamente, la interfaz se actualiza automáticamente sin necesidad de recargar la página.

---

## Eliminación de cursos

Cada tarjeta contiene un botón para eliminar el curso.

Antes de eliminarlo, el sistema muestra un mensaje de confirmación.

Después de eliminarlo, el curso desaparece automáticamente de la interfaz.

---

## Estado de carga

Mientras el frontend consulta la API, se muestra el mensaje:

```text
Cargando cursos...
```

---

## Manejo de errores

Cuando la API no responde o el backend no está ejecutándose, se muestra un mensaje de error.

Ejemplo:

```text
No se pudieron obtener los cursos. Verifique que el backend esté ejecutándose.
```

También se incluye un botón para intentar cargar los cursos nuevamente.

---

## Autor

**JORGE YANEZ** 
