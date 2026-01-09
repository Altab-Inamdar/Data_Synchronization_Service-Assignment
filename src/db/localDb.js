const mysql = require("mysql2/promise");

module.exports = mysql.createPool({
  host: process.env.DB_A_HOST,
  user: process.env.DB_A_USER,
  password: process.env.DB_A_PASS,
  database: process.env.DB_A_NAME
});
