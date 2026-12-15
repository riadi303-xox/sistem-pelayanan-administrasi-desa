CREATE TABLE IF NOT EXISTS penduduk (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nik TEXT NOT NULL UNIQUE,
  no_kk TEXT NOT NULL,
  nama TEXT NOT NULL,
  tempat_lahir TEXT NOT NULL,
  tanggal_lahir TEXT NOT NULL,
  jenis_kelamin TEXT NOT NULL CHECK (jenis_kelamin IN ('L','P')),
  agama TEXT NOT NULL,
  status_perkawinan TEXT NOT NULL,
  pekerjaan TEXT NOT NULL,
  alamat TEXT NOT NULL,
  rt TEXT NOT NULL,
  rw TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nama TEXT NOT NULL,
  username TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'warga' CHECK (role IN ('admin','warga')),
  penduduk_id INTEGER REFERENCES penduduk(id),
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
);