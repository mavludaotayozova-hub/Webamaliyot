// db.js — MySQL bilan ulanish (pool: tayyor ulanishlar havzasi)
require("dotenv").config(); // .env faylidagi sozlamalarni o'qiydi
const mysql = require("mysql2/promise");

module.exports = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  connectionLimit: 10
});
