const express = require("express");
const app = express();
let bodyParser = require("body-parser");
let db = require("../db.js");
let router = require("./routes/route.js");
const cors = require("cors"); 
const path = require("path");

require("dotenv").config();

app.use(cors({ origin: "http://localhost:5173", credentials: true })); 
app.use(express.static("public"));

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());


app.use("/", router);

app.use((req, res, next) => {
  next(); 
});

// Central error handler
app.use((err, req, res, next) => {
  console.error("Central Error Handler:", err.message);
  res.status(500).json({ error: "Something went wrong!" });
});

process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection:", reason);
});

module.exports = app;
