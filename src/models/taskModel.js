const pg = require("../config/db") //aqui estamos llando a la conexion de la BD y ya podemos hacer consultas a la BD

// FUNCION PARA OBTENER TODAS LAS TAREAS

const getTasks = async()=>{
    try{
        const res = await pg.query("SELECT * FROM tareas")
        return res.rows  //para que el usuario pueda visulizarlo pero en filas 
    } catch(error){
        throw error

    }
}

// Funcion para obtener todads las tareas por ID
const getTasksById = async(id)=>{
    try {
        const res = await pg.query("SELECT * FROM tareas WHERE id = $1", [id])
        return res.rows[0]   // seria le primer valor q estas most5rado aqui
    } catch (error){
        throw error
    }
}

// Async permite usar await, await espera el resultado de una promesa, si es resolve entra a lo siguente si es rechasada se va la reacjt, y throw lo manda al de arriba 

// Funcion para crear una nueva tarea
const createTask = async (task)=>{
    const {title, descripcion} = task
    try {
        const res = await pg.query("INSERT INTO tareas (title,descripcion) VALUES ($1,$2) RETURNING *", [title,descripcion])
        return res.rows[0]  // Esto te faltaba
    } catch (error) {
        throw (error)
    }
}
// funcion para actualizar una tarea
const updateTask = async(id, task) =>{
    const {title, descripcion} = task
    try {
        const res = await pg.query("UPDATE tareas SET title = $1, descripcion = $2 WHERE id = $3 RETURNING *",[title,descripcion,id])
        return res.rows[0]  // Esto te faltaba
    } catch (error) {
        throw error
    }
}

// Funcion para eleiminar una tarea
const deleteTsk = async(id)=>{
    try {
        const res = await pg.query("DELETE FROM tareas WHERE id=$1 RETURNING *",[id])
        return res.rows[0]  // Esto te faltaba
    } catch (error) {
        throw error
    }
}

module.exports = {
    getTasks,
    getTasksById,
    createTask,
    updateTask,
    deleteTsk
}