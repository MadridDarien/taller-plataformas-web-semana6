const express = require("express");
const https = require("https");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3443;

/* Permite recibir JSON */
app.use(express.json());

/* Archivos estáticos */
app.use(express.static(path.join(__dirname)));

/* Página principal */
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

/* API productos */
app.get("/api/productos", (req, res) => {
    res.json([
        { id: 1, nombre: "Camiseta Deportiva", precio: 19990 },
        { id: 2, nombre: "Pantalón Deportivo", precio: 24990 },
        { id: 3, nombre: "Botella Fitness", precio: 9990 }
    ]);
});

/* API checkout */
app.post("/api/checkout", (req, res) => {
    const datos = req.body;

    console.log("Compra recibida:");
    console.log(datos);

    res.json({
        estado: "ok",
        mensaje: "Compra confirmada correctamente",
        cliente: datos.nombre
    });
});

/* Servidor HTTPS */
https.createServer(
{
    pfx: fs.readFileSync(path.join(__dirname, "ssl", "localhost.pfx")),
    passphrase: "1234"
},
app
).listen(PORT, () => {
    console.log(`Servidor HTTPS funcionando en https://localhost:${PORT}`);
});