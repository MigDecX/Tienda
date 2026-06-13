const jwt = require("jsonwebtoken");

const secret = process.env.JWT_SECRET || "mi_secreto_seguro";

const verificarToken = (req, res, next) => {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"];

    if (!authHeader) {
        return res.status(403).json({mensaje: "no hay token"});
    }

    const token = authHeader.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader;

    try {
        const decoded = jwt.verify(token, secret);
        req.usuario = decoded;
        next();
    } catch (error) {
        return res.status(401).json({mensaje: "token invalido"});
    }
};

module.exports = verificarToken;