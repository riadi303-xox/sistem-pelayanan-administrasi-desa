// Membuat akun admin default: username "admin", password "admin123"
// Jalankan: npm run seed
const bcrypt = require('bcryptjs');
const db = require('../config/database');

(async () => {
    try {
        const [rows] = await db.query('SELECT id FROM users WHERE username = ?', ['admin']);
        if (rows.length > 0) {
            console.log('Akun admin sudah ada.');
        } else {
            const hash = await bcrypt.hash('admin123', 10);
            await db.query(
                'INSERT INTO users (nama, username, password, role) VALUES (?, ?, ?, ?)',
                ['Administrator Desa', 'admin', hash, 'admin']
            );
            console.log('Akun admin dibuat -> username: admin | password: admin123');
        }
    } catch (err) {
        console.error('Seed gagal:', err.message);
    } finally {
        await db.end();
    }
})();
