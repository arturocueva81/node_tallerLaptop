const express = require("express");
const app = express();
const PUERTO = 3000;

let siguienteId = 1;
let laptops = [];

//middleware
app.use("/laptops", (req, res, next) => {
    console.log("Simulando validación de token y permisos");
    next();
});
app.use(express.json());

//creacion de los endpoints
//CREAR
app.post('/laptops', (req, res) => {
    console.log("Ingreso a creacion de laptops");
    if (!req.body.marca || !req.body.procesador || !req.body.memoria || !req.body.disco) {
        return res.status(400).json({ "mensaje": "Faltan datos obligatorios de la laptop" });
    }
    req.body.id = siguienteId++;
    console.log(req.body);
    laptops.push(req.body);
    res.send(req.body);
});

// definicion del puerto 
app.listen(PUERTO, () => {
    console.log("Servidor iniciado correctamente en el puerto: " + PUERTO);
});


