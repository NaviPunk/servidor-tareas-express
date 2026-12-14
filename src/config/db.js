//import { Client } from 'pg'
const {Pool} = require('pg')
const dotenv = require("dotenv")
dotenv.config()
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  ssl: {
    rejectUnauthorized: true
  } 
})

// Verificar la conexion a la BD

pool.connect((err,client,release)=>{
    if(err){
        console.log("error de conexion", err.stack)  // el estak es mas completo para mostrar erroes porq mo solo te muestra el mesaje sino q todso lo q tiene el error
    }
    else{
        console.log("conexion exitosaaaaaaaaa")
    }
    release()
})
module.exports = pool