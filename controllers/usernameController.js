const db = require("../db/queries");

async function getUsernames(req, res) {
  const usernames = await db.getAllUsernames();
  console.log("Usernames: ", usernames);
  res.render("index", { usernames: usernames });
}

async function createUsernameGet(req, res) {
  res.render("form");
}

async function createUsernamePost(req, res) {
  const { username } = req.body;
  await db.insertUsername(username);
  res.redirect("/");
}

async function searchUsernames(req, res) {
  const { search } = req.query;
  const usernames = await db.searchUsernames(search);
  console.log(usernames);
  res.render("index", { usernames: usernames });
}

module.exports = {
  getUsernames,
  createUsernameGet,
  createUsernamePost,
  searchUsernames,
};
