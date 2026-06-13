const model = require('../models/productoModel');

// GET - obtener todos los productos
const obtenerProducto = (req, res) => {
    model.getProductos((error, data) => {
        if (error) return res.status(500).json({ error });

        res.json(data);
    });
};

// POST - crear producto
const crearProducto = (req, res) => {
    model.crearProducto(req.body, (error, data) => {
        if (error) return res.status(500).json({ error });

        res.json({
            mensaje: "Producto creado correctamente",
            data
        });
    });
};

// PUT - actualizar producto
const actualizarProducto = (req, res) => {
    model.actualizarProducto(req.params.id, req.body, (error) => {
        if (error) return res.status(500).json({ error });

        res.json({
            mensaje: "Producto actualizado correctamente"
        });
    });
};

// DELETE - eliminar producto
const eliminarProducto = (req, res) => {
    model.eliminarProducto(req.params.id, (error) => {
        if (error) return res.status(500).json({ error });

        res.json({
            mensaje: "Producto eliminado correctamente"
        });
    });
};

module.exports = {
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
};