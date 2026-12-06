// Dipakai untuk melindungi halaman khusus admin
function requireAdmin(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({ message: 'Silakan login terlebih dahulu' });
    }
    if (req.session.user.role !== 'admin') {
        return res.status(403).json({ message: 'Akses khusus admin' });
    }
    next(); // lolos, lanjut ke halaman tujuan
}

module.exports = { requireAdmin };
