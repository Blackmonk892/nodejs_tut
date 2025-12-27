//express js tutorial just basics

const express = require("express");
const app = express();

app.get("/", (req, res) => {
  console.log("data send by browser =>>>", req.query);
  res.send("welcome to this world my child");
});

app.get("/about", (req, res) => {
  res.send("well this baccha is about page");
});

app.get("/help", (req, res) => {
  res.send("well this baccha is help page");
});

app.listen(3000);
