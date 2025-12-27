const express = require("express");
const path = require("path");

const app = express();
const publicPath = path.join(__dirname, "crud");

//app.use(express.static(publicPath));

app.get("/", (req, res) => {
  res.sendFile(`${publicPath}/index.html`);
});

app.get("/about", (req, res) => {
  res.sendFile(`${publicPath}/about.html`);
});

app.use((req, res) => {
  res.sendFile(`${publicPath}/nopage.html`);
});

app.listen(3000);
