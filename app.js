const express = require("express");
const app = express();
const PUERTO = 3000;

// definicion del puerto 
app.listen(PUERTO, () => {
    console.log("Servidor iniciado correctamente en el puerto: " + PUERTO);
});


