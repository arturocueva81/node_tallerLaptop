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

//LEER TODAS LAS LAPTOPS REGISTRADAS
app.get('/laptops', (req, res) => {
    console.log("Consultar todas las laptops");
    res.send(laptops);
});

//LEER POR ID
app.get('/laptops/:id', (req, res) => {
    const id = req.params.id;
    console.log("Consultar laptop por ID");
    const laptopEncontrada = laptops.find(laptop => laptop.id == id);
    console.log(laptopEncontrada);
    if (laptopEncontrada) {
        res.send(laptopEncontrada);
    } else {
        return res.status(404).json({ "mensaje": "Laptop no encontrada" });
    }
});

//MODIFICAR
app.put('/laptops/:id', (req, res) => {
    const id = req.params.id;

    console.log("Código recibido por URL: " + id);
    console.log("Actualizando el registro de la laptop con id: " + id);

    const laptopEncontrada = laptops.find(laptop => laptop.id == id);

    if (laptopEncontrada) {
        laptopEncontrada.marca = req.body.marca;
        laptopEncontrada.procesador = req.body.procesador;
        laptopEncontrada.memoria = req.body.memoria;
        laptopEncontrada.disco = req.body.disco;

        console.log("Registro actualizado correctamente:");
        console.log(laptopEncontrada);

        res.send(laptopEncontrada);
    } else {
        return res.status(404).json({ "mensaje": "Laptop no encontrada" });
    }
});

//ELIMINAR
app.delete('/laptops/:id', (req, res) => {
    const id = req.params.id;

    console.log("Código recibido por URL: " + id);
    console.log("Eliminando la laptop con id: " + id);

    const indice = laptops.findIndex(laptop => laptop.id == id);

    if (indice !== -1) {
        laptops.splice(indice, 1);
        console.log("Laptop eliminada. Laptops restantes: " + laptops.length);
        res.status(200).send();
    } else {
        return res.status(404).json({ "mensaje": "Laptop no encontrada" });
    }
});


// definicion del puerto 
app.listen(PUERTO, () => {
    console.log("Servidor iniciado correctamente en el puerto: " + PUERTO);
});


