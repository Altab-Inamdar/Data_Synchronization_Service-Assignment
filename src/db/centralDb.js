const mysql = require("mysql2/promise");

module.exports = mysql.createPool({
  host: process.env.DB_B_HOST,
  user: process.env.DB_B_USER,
  password: process.env.DB_B_PASS,
  database: process.env.DB_B_NAME
});
