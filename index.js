const express = require("express");
const app = express();
const cors = require("cors");
const port = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello from users world");
});

const users = [
  { id: 1, name: "mrinmoy", email: "mrinmoy@gmail.com" },
  { id: 2, name: "suman", email: "suman@gmail.com" },
  { id: 3, name: "souvik", email: "souvik@gmail.com" },
];

app.get("/users", (req, res) => {
  res.send(users);
});

app.post("/users", (req, res) => {
  console.log("Data in the request:", req.body);

  const newUser = req.body;
  newUser.id = users.length + 1;
  users.push(newUser);

  res.send({
    success: true,
    data: newUser,
    message: "User created successfully",
  });
});

app.get("/posts", (req, res) => {
  res.send("There are all post here");
});

app.get("/products", (req, res) => {
  res.send("There are all products here");
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
