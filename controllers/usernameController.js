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

async function getUsernamesSearch(req, res) {
  const { query } = req.query;
  const usernames = await db.searchUsernames(query);
  console.log(usernames);
  res.render("search", { usernames: usernames });
}

async function deleteUsernames(req, res) {
  await db.deleteAllUsernames();
  res.redirect("/");
}

module.exports = {
  getUsernames,
  createUsernameGet,
  createUsernamePost,
  getUsernamesSearch,
  deleteUsernames
};
