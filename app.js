require("dotenv").config();

const express = require("express");
const path = require("node:path");

const {
  createUsernamePost,
  getUsernames,
  createUsernameGet,
  getUsernamesSearch,
  deleteUsernames,
} = require("./controllers/usernameController");

const app = express();
const PORT = 3000;

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.get("/", getUsernames);
app.get("/new", createUsernameGet);
app.post("/new", createUsernamePost);
app.get("/search", getUsernamesSearch);
app.post("/delete", deleteUsernames);

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`App listening on port ${PORT}`);
});
