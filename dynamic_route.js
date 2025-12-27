import express from "express";
const app = express();

app.get("/", (req, resp) => {
  const users = ["Alice", "Bob", "Charlie", "shampy"];
  let data = `<ul>`;

  for (let i = 0; i < users.length; i++) {
    data += `<li><a href = "user/${users[i]}">${users[i]}</a></li>`;
  }

  data += `</ul>`;
  resp.send(data);
});

app.get("/user/:name", (req, resp) => {
  const userName = req.params.name;
  resp.send(`this is ${userName} page`);
});

app.listen(3000);
console.log("server is running on port 3000");
