const express = require("express");
const connectdb = require("./config/db");
const playerRoutes = require("./routes/playerRoutes");

const app = express();

app.use(express.json());

connectdb();

app.use("/api", playerRoutes);

app.listen(3005, ()=>{
    console.log("Server Running...");
});