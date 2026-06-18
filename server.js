const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Dinosaurio = require("./models/Dinosaurio");

const app = express();

app.use(cors());
app.use(express.json());

/* CONEXIÓN A MONGO */
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Mongo conectado"))
.catch(err => console.log("Error Mongo:", err));

/* RUTA BASE */
app.get("/", (req, res) => {
    res.send("API de dinosaurios funcionando 🦖");
});

/* CREATE */
app.post("/dinosaurios", async (req, res) => {
    try {
        const nuevo = new Dinosaurio(req.body);
        await nuevo.save();
        res.json(nuevo);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/* READ (ESTA TE FALTABA 🔥) */
app.get("/dinosaurios", async (req, res) => {
    try {
        const datos = await Dinosaurio.find();
        res.json(datos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/* UPDATE */
app.put("/dinosaurios/:id", async (req, res) => {
    try {
        const actualizado = await Dinosaurio.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(actualizado);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/* DELETE */
app.delete("/dinosaurios/:id", async (req, res) => {
    try {
        await Dinosaurio.findByIdAndDelete(req.params.id);
        res.json({ mensaje: "Eliminado" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

/* PORT RENDER */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor activo en puerto " + PORT);
});