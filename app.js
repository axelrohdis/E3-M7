const pool = require("./db");

// Funcion para insertar una tarea:

async function insertarTarea(titulo, descripcion) {
  try {
    const consulta = "INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2)";
    const valores = [titulo, descripcion];

    const resultado = await pool.query(consulta, valores);

    console.log(`Tarea "${titulo}" insertada con éxito.`);
    console.log(`Filas afectadas: ${resultado.rowCount}`);
  } catch (error) {
    console.error("Error al insertar tarea:", error);
  }
}

// Función para actualizar una tarea:

async function actualizarTarea(id, nuevoTitulo, nuevaDescripcion) {
  try {
    const consulta =
      "UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3";

    const valores = [nuevoTitulo, nuevaDescripcion, id];

    const resultado = await pool.query(consulta, valores);

    console.log(`Tarea con ID ${id} actualizada.`);
    console.log(`Filas afectadas: ${resultado.rowCount}`);
  } catch (error) {
    console.error("Error al actualizar tarea:", error);
  }
}

// Función para eliminar una tarea:

async function eliminarTarea(id) {
  try {
    const consulta = "DELETE FROM tareas WHERE id = $1";
    const valores = [id];

    const resultado = await pool.query(consulta, valores);

    console.log(`Tarea con ID ${id} eliminada.`);
    console.log(`Filas afectadas: ${resultado.rowCount}`);
  } catch (error) {
    console.error("Error al eliminar tarea:", error);
  }
}

// Función Main para ejecutar las operaciones: 
async function main() {
  await insertarTarea("Nueva Tarea", "Descripción de la nueva tarea.");

  await actualizarTarea(
    1,
    "Aprender PostgreSQL",
    "Completar todos los ejercicios de la guía de base de datos."
  );

  await eliminarTarea(2);
}

main();
