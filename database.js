const sqlite3 = require("sqlite3").verbose();
const DBSOURCE = "users.db";

const db = new sqlite3.Database(DBSOURCE, (err) => {
  if (err) {
    console.error(err.message);
    throw err;
  } else {
    console.log("✅ Connected to SQLite DB");
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        phone TEXT,
        company TEXT,
        street TEXT,
        city TEXT,
        zipcode TEXT,
        lat TEXT,
        lng TEXT
    )`);
  }
});

module.exports = db;
