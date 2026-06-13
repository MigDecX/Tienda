const model = require("../models/userModel");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET || "mi_secreto_seguro";

//registro
const register = (req, res) => {

    const passwordhash = bcrypt.hashSync(req.body.password, 10);

    model.crearUsuario(
        {email: req.body.email, password: passwordhash},
        (err) => {
            if (err) return res.status(500).json(err);

            res.json({mensaje: 'usuario creado'});
        }
    );
};

// login

const login = (req, res) => {
    model.buscarUsuario(req.body.email, (err, data) => {
        if (err) return res.status(500).json(err);

        if (!data || data.length === 0) {
            return res.status(400).json({mensaje: "usuario no existe"});
        }

        const usuario = data[0];

        const passwordValida = bcrypt.compareSync(
            req.body.password,
            usuario.password
        );

        if (!passwordValida) {
            return res.status(401).json({mensaje: "password incorrecta"});
        }

        const token = jwt.sign(
            {id: usuario.id, email: usuario.email},
            secret,
            {expiresIn: "10m"}
        );

        res.json({token});
    });
};

module.exports = {
    register,
    login
};
