const express = require('express');
const router = express.Router();


const controller = require("../controller/productoControler");

router.get("/", controller.obtenerProducto);

router.post("/", controller.crearProducto);

router.put("/:id", controller.actualizarProducto);

router.delete("/:id", controller.eliminarProducto);

module.exports = router;