const bcrypt = require('bcryptjs');
const fs = require('fs');

const password = process.argv[2];
if (!password) {
  console.log('Pakai: node admin.js PASSWORD_ANDA');
  process.exit(1);
}

const hash = bcrypt.hashSync(password, 10);
const sql = "INSERT OR IGNORE INTO users (nama, username, password, role) VALUES ('Administrator Desa', 'admin', '" + hash + "', 'admin');";

fs.writeFileSync('database/admin_lokal.sql', sql);
console.log('File database/admin_lokal.sql dibuat.');