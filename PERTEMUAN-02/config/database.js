
require('dotenv').config();
const mysql = require('mysql2/promise');

// Pool koneksi MySQL
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME || 'db_pelayanan_desa',

    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: true,

    // Mengatasi autentikasi caching_sha2_password
    allowPublicKeyRetrieval: true
});

module.exports = db;
