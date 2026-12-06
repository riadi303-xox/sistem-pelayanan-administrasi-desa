require('dotenv').config();
const mysql = require('mysql2/promise');

// Pool koneksi MySQL (pakai versi promise agar bisa async/await)
const db = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'db_pelayanan_desa',
    allowPublicKeyRetrieval: true,
    waitForConnections: true,
    connectionLimit: 10,
    dateStrings: true
});

module.exports = db;
