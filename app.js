const express = require("express");

const cors = require('cors');

const app = express();

//middlewere

app.use(cors())
app.use(express.json());

// Rutas

const productoRoutes = require("./src/routes/productoRoutes");
const authRoutes = require("./src/routes/routeAuth");

app.use("/producto", productoRoutes);
app.use("/auth", authRoutes);

module.exports = app;
