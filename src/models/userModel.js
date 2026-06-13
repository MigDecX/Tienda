const conexion = require('../confing/db');

// buscar usuarios
const buscarUsuario = (email, callback) => {
    conexion.query(
        "select * from usuarios where email=?",
        [email],
        callback
    );
};

// crear usuario
const crearUsuario = (data, callback) => {
    conexion.query(
        "insert into usuarios(email, password) values (?, ?)",
        [data.email, data.password],
        callback
    );
};

module.exports = {
    buscarUsuario,
    crearUsuario
};