const pool = require("./pool");

async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

async function insertUsername(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

async function searchUsernames(searchQuery) {
  const { rows } = await pool.query(
    "SELECT * FROM usernames WHERE LOWER(username) LIKE LOWER(($1))",
    [`%${searchQuery}%`]
  );
  return rows;
}

async function deleteAllUsernames() {
  await pool.query("TRUNCATE TABLE usernames");
}

module.exports = {
  getAllUsernames,
  insertUsername,
  searchUsernames,
  deleteAllUsernames,
};
