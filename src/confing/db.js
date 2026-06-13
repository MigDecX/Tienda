const mysql = require("mysql2");

const conexion = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "tienda"
});

conexion.connect((error) =>{
    if(error){
        console.log("error en la base de datos",error);
        return;
    }
    console.log("mysql conectado");
});

module.exports = conexion;