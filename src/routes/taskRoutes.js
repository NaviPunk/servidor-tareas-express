const express = require("express")
const router = express.Router()
const taskController = require("../controllers/taskController")

const {body,param,validationResult} = require("express-validator")
const validateTask = [
    // tarea1
    body("title")
    .isLength({min:1}).withMessage("title es requerido")
    .isString().withMessage("title es un string")
    .trim().escape(), // este el perimero evita q se envien espacion en medio o cualquier espacio y el segundo evita q se envien inyeciones SQL
    body("descripcion")
    .optional()
    .isString().withMessage("Es un string")  // aaa ya aqui manda este mesaje en caso de q no sea un string )
    .trim().escape()
]

const validateParamTaskId =[
    param("id")
    .isInt({gt:0}).withMessage("El id de la tarea tiene q ser mayor q 0 y valor positivo") // el gt es lo q hace eso dijo asi q hay q invtigar mas que hace ese gt pero parecep poderorso, aaa ya con esto solo hacepta valores positivos y mayor que 0
    .toInt() // para q lo convierta en entero y se mas seguro o algo asi
]


router.get("/",taskController.getTasks)
router.get("/:id", validateParamTaskId, taskController.getTaskById)  //solo entra si pasa el filtro
router.post("/",validateTask, taskController.createTask)
router.put("/:id",validateParamTaskId.concat(validateTask), taskController.updateTask)
router.delete("/:id",validateParamTaskId, taskController.deleteTsk)


module.exports = router
