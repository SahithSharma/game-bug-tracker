
const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const mysql = require("mysql2");

const pool = mysql.createPool({

    host: process.env.DB_HOST,

    user: process.env.DB_USER,

    password: process.env.DB_PASSWORD,

    database: process.env.DB_NAME,

    waitForConnections: true,

    connectionLimit: 10,

    queueLimit: 0

});

pool.getConnection((error, connection) => {

    if (error) {
        console.log("Database connection failed:", error.message);
        return;
    }

    console.log("MySQL Database Connected Successfully!");

    connection.release();

});

module.exports = pool;
