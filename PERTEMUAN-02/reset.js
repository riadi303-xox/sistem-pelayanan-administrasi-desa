const bcrypt = require('bcryptjs');
const fs = require('fs');

const hash = bcrypt.hashSync('riadi1124', 10);
const sql = "UPDATE users SET password = '" + hash + "' WHERE username = 'admin';";

fs.writeFileSync('database/reset_admin.sql', sql);
console.log('Selesai. Hash:', hash);