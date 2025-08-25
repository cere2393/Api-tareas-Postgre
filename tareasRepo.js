const { Pool } = require('pg');

// Configuración de la conexión a Postgres
const pool = new Pool({
    host: process.env.PGHOST || 'localhost',
    port: process.env.PGPORT || 5432,
    database: process.env.PGDATABASE,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD
});

// Obtener todas las tareas
async function getAll() {
    const { rows } = await pool.query('SELECT * FROM tareas ORDER BY id');
    return rows;
}

// Obtener una tarea por id
async function getById(id) {
    const { rows } = await pool.query('SELECT * FROM tareas WHERE id = $1', [id]);
    return rows[0] || null;
}

// Crear una tarea nueva
async function create({ titulo, completada = false }) {
    const { rows } = await pool.query(
        'INSERT INTO tareas (titulo, completada) VALUES ($1, $2) RETURNING *',
        [titulo, Boolean(completada)]
    );
    return rows[0];
}

// Actualizar una tarea
async function update(id, { titulo, completada }) {
    const sets = [];
    const vals = [];
    let i = 1;

    if (typeof titulo === 'string') { sets.push(`titulo = $${i++}`); vals.push(titulo); }
    if (typeof completada !== 'undefined') { sets.push(`completada = $${i++}`); vals.push(Boolean(completada)); }
    if (sets.length === 0) return null;

    vals.push(id);
    await pool.query(`UPDATE tareas SET ${sets.join(', ')} WHERE id = $${i}`, vals);
    return await getById(id);
}

// Eliminar una tarea
async function remove(id) {
    const { rows } = await pool.query('DELETE FROM tareas WHERE id = $1 RETURNING *', [id]);
    return rows[0] || null;
}

// Exportamos las funciones
module.exports = { getAll, getById, create, update, remove };
