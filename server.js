const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Dinosaurio = require("./models/Dinosaurio");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("Mongo conectado"))
.catch(err => console.log(err));


// CREATE

app.post("/dinosaurios", async(req,res)=>{

const nuevo = new Dinosaurio(req.body);

await nuevo.save();

res.json(nuevo);

});


// READ

app.get("/dinosaurios", async(req,res)=>{

const datos = await Dinosaurio.find();

res.json(datos);

});


// UPDATE

app.put("/dinosaurios/:id", async(req,res)=>{

const actualizado =
await Dinosaurio.findByIdAndUpdate(
req.params.id,
req.body,
{new:true}
);

res.json(actualizado);

});


// DELETE

app.delete("/dinosaurios/:id", async(req,res)=>{

await Dinosaurio.findByIdAndDelete(req.params.id);

res.json({
mensaje:"Eliminado"
});

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Servidor activo en puerto " + PORT);
});