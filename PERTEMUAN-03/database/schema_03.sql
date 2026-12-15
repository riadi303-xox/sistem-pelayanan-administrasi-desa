CREATE TABLE IF NOT EXISTS jenis_surat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL UNIQUE,
  kode TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS permohonan_surat (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL REFERENCES users(id),
  jenis_surat_id INTEGER NOT NULL REFERENCES jenis_surat(id),
  keperluan TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'diproses' CHECK (status IN ('diproses','disetujui','ditolak')),
  catatan TEXT,
  nomor_surat TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO jenis_surat (nama, kode) VALUES
  ('Surat Keterangan Domisili', 'SKD'),
  ('Surat Keterangan Tidak Mampu', 'SKTM'),
  ('Surat Keterangan Usaha', 'SKU'),
  ('Surat Pengantar KTP', 'SPK'),
  ('Surat Keterangan Kelahiran', 'SKL');