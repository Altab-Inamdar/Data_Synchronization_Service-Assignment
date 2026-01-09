const express = require("express");
const userRoutes = require("./routes/userRoutes");
const orderRoutes = require("./routes/orderRoutes");
const syncRoutes =require("./routes/syncRoutes")

const app = express();
app.use(express.json());

app.use(userRoutes);
app.use(orderRoutes);
app.use(syncRoutes);

module.exports = app;
