require('dotenv').config()
const express = require("express");
const cors = require("cors");
const connexion = require("./config/db");

connexion();

const app = express();
app.use(cors);
app.use(express.json());


// Route de test
// app.use("/api", require("./routes/index"));
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Bienvenue sur l'API de Gestion d'Emploi du Temps"
    });
});

module.exports = app;

// dW5PT65CN5Q5cdBG
// moctarniang67_db_user
