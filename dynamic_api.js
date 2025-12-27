import express from "express";
import userData from "./user.json" with { type: "json" };


const app = express();
const PORT = 3000;

app.get("/", (req, resp) => {
  resp.send(userData);
});

app.get("/user/:id", (req,resp) => {
    const id = req.params.id;
    const filteredData = userData.filter((user) => user.id == id);
    resp.send(filteredData);
});

app.get("/user-by-name/:name", (req,resp) => {
    const name = req.params.name;
    const filteredData = userData.filter((user) => user.name.toLowerCase() === name.toLowerCase());

    resp.send(filteredData);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
