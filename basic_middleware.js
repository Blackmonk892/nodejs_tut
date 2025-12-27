const express = require("express");
const app = express();
const route = express.Router();

const reqFilter = (req, res, next) => {
  if (!req.query.age) {
    return res.send("please enter your age");
  } else if (Number(req.query.age) < 18) {
    return res.send("you are not allowed");
  } else {
    next();
  }
};

route.use(reqFilter);

//app.use(reqFilter);

app.get("/", (req, res) => {
  res.send("Access Granted welcome to hogwarts");
});

route.get("/users", (req, res) => {
  res.send("welcome to users page");
});

route.get("/contact", (req, res) => {
  res.send("welcome to contacts page");
});

app.get("/send", (req, res) => {
  res.send("welcome to send page");
});

app.use("/", route);

app.listen(3000, () => {
  console.log("server running on http://localhost:3000");
});
