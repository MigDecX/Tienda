const conexion = require('../confing/db');

// Obtener todos los productos
const getProductos = (callback) => {
    conexion.query("SELECT * FROM productos", callback);
};


// Agregar producto
const crearProducto = (data, callback) => {
    conexion.query(
        "INSERT INTO productos (nombre, precio) VALUES (?, ?)",
        [data.nombre, data.precio],
        callback
    );
};

// Actualizar producto
const actualizarProducto = (id, data, callback) => {
    conexion.query(
        "UPDATE productos SET nombre = ?, precio = ? WHERE id = ?",
        [data.nombre, data.precio, id],
        callback
    );
};

// Eliminar producto
const eliminarProducto = (id, callback) => {
    conexion.query(
        "DELETE FROM productos WHERE id = ?",
        [id],
        callback
    );
};

module.exports = {
    getProductos,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};