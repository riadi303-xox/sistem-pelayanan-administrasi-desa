
CREATE TABLE IF NOT EXISTS pengajuan_surat (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    jenis_surat TEXT NOT NULL,
    keperluan TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'menunggu'
        CHECK (status IN ('menunggu', 'diproses', 'selesai', 'ditolak')),
    catatan_admin TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
);

CREATE INDEX IF NOT EXISTS idx_pengajuan_user
ON pengajuan_surat(user_id);

CREATE INDEX IF NOT EXISTS idx_pengajuan_status
ON pengajuan_surat(status);
