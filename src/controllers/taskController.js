const taskModel = require("../models/taskModel")
const { validationResult } = require("express-validator")
// Obtner todas las tareas
const getTasks = async (req, res, next) => {  // ese nex sirve paroa asigarle a un midelware superior// osea en este caso le estasmo enviando el erro a un midelware superior con next
    try {
        const task = await taskModel.getTasks()
        res.json(task)

    } catch (error) {
        //res.status(500).json({ error: error.message })
        next(error)  // sirve para madara el error al midelware de erroes q creamos osea ya esta cetralizado

    }
}

// task es un objeto y javascript cuado es un objeto si esta lleno en el if lo pone como true pero si esta vasillo aun madne un erro o este vasio o lago asi lo pone como false 

const getTaskById = async (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) { // si es diferente de vacio entra aca osea en si quiere decir q si hay algo entra ahi 
        return res.status(400).json({ errors: errors.array() })
    }
    try {
        const task = await taskModel.getTasksById(req.params.id)
        if (!task) {
            return res.status(404).json({ error: "Tarea no encotrada" })
        }
        res.json(task)
    } catch (error) {
        //res.status(500).json({ error: error.message })
        next(error)
    }
}

// crear una nueva tarea 
const createTask = async (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) { // si es diferente de vacio entra aca osea en si quiere decir q si hay algo entra ahi 
        return res.status(400).json({ errors: errors.array() })
    }
    try {
        const newTask = await taskModel.createTask(req.body) // aqui se evia un vuerpo enter porq en la parte de los moldeos de BD esta pidiendo varios valores
        res.status(201).json(newTask)
    } catch (error) {
        //res.status(500).json({ error: error.message })
        next(error)
    }
}

// Actualizar una tarea

const updateTask = async (req, res,next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) { // si es diferente de vacio entra aca osea en si quiere decir q si hay algo entra ahi 
        return res.status(400).json({ errors: errors.array() })
    }
    try {
        const updateTask = await taskModel.updateTask(req.params.id, req.body)
        if (!updateTask) {
            return res.status(404).json({ error: "tarea no encotrada" })
        }
        res.json(updateTask)
    } catch (error) {
        //res.status(500).json({ error: error.message })
        next(error)
    }
}

// Eliminar una tarea

const deleteTsk = async (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) { // si es diferente de vacio entra aca osea en si quiere decir q si hay algo entra ahi 
        return res.status(400).json({ errors: errors.array() })
    }
    try {
        const deleteTsk = await taskModel.deleteTsk(req.params.id)
        if (!deleteTsk) {
            return res.status(404).json({ error: "tarea no encotrada" })
        }
        res.json({
            message: "tarea eliminada",
            tarea_eliminida: deleteTsk
        })

    } catch (error) {
        next(error)
        //res.status(500).json({ error: error.message })
    }
}

module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTsk
}