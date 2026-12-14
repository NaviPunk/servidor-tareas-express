const express = require("express")
const bodyParser = require("body-parser")
const taskRouters = require("./routes/taskRoutes")

const dotenv = require("dotenv")  // esto es para las variables de netorno osea utilizar .env
const errorHandler = require("./middleware/errorHandler")
const { default: helmet } = require("helmet")
dotenv.config()

const app = express()

const PORT = process.env.PORT || 3000   // aaa ya si ves bien exporto el .env para utilizarlo en aca

app.use(helmet()) // auqi es donde usamos esto y dijo q esto sirve para muchas cosas de reguridad entoces investigar mas poara que sriver especificamente
app.use(bodyParser.json())  //
//app.use(express.json())  esto es como se hace hoy ahora en express porq ya viene incirporado en el express
app.use("/tasks",taskRouters) // esto quiere decir q la ruta origina va a ser tasks y luego ya todo lo q venga de task routs  // asignacion del rutas
app.use(errorHandler)  // con esto estamos abilitado el midelawere q creamos para los errores eso quiere decir q con esto agarraremso lo eerores y los madaremos directo a lo midelwars


app.listen(PORT,()=>{
    console.log(`Escuchando en el puerto ${PORT}`)
})



//Add the connection strings for my Neon project nameless-feather-30819806 in organization org-green-pine-40978035 to my app by following the instructions at https://neon.com/get-started/prompt.md


//# Postgres — conexión a la base de datos DATABASE_URL="postgresql://neondb_owner:********@ep-young-wind-b6tmfpc1.c-2.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require" DATABASE_URL_POOLED="postgresql://neondb_owner:********@ep-young-wind-b6tmfpc1-pooler.c-2.sa-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require"