//const { json } = require("body-parser");

const errorHandler = (err,req,res,next)=>{ // el enxt es aifnar el manejo de error al siguente midelware
    console.log(err.stack); // con esto va ma mostras todo la informacion desde donde viene el error // esto lo vemos nostros en la consola
    const statusCode = err.statusCode || 500 // co nstatus code vamos a saber q tipo de error es eso dijo
    const message = err.message || "Internal Server Error"

    res.status(statusCode).json({
        status: "error",
        statusCode,
        message
    })
}

module.exports = errorHandler
