const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./absensi.db');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS pengguna (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nama TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        peran TEXT NOT NULL,
        dibuat_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        diperbarui_pada TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS mahasiswa (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pengguna_id INTEGER,
        nim TEXT UNIQUE NOT NULL,
        program_studi TEXT,
        angkatan INTEGER,
        FOREIGN KEY (pengguna_id) REFERENCES pengguna(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS dosen (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        pengguna_id INTEGER,
        nidn TEXT UNIQUE NOT NULL,
        departemen TEXT,
        FOREIGN KEY (pengguna_id) REFERENCES pengguna(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS mata_kuliah (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kode TEXT UNIQUE NOT NULL,
        nama TEXT NOT NULL,
        sks INTEGER
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS kelas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mata_kuliah_id INTEGER,
        dosen_id INTEGER,
        nama_kelas TEXT,
        semester TEXT,
        tahun_akademik TEXT,
        FOREIGN KEY (mata_kuliah_id) REFERENCES mata_kuliah(id),
        FOREIGN KEY (dosen_id) REFERENCES dosen(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS peserta_kelas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        mahasiswa_id INTEGER,
        kelas_id INTEGER,
        FOREIGN KEY (mahasiswa_id) REFERENCES mahasiswa(id),
        FOREIGN KEY (kelas_id) REFERENCES kelas(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS sesi_absensi (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        kelas_id INTEGER,
        pertemuan_ke INTEGER,
        topik TEXT,
        tanggal DATE,
        jam_mulai TIME,
        jam_selesai TIME,
        FOREIGN KEY (kelas_id) REFERENCES kelas(id)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS absensi (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        sesi_id INTEGER,
        mahasiswa_id INTEGER,
        status TEXT, -- Misal: Hadir, Sakit, Izin, Alpa
        waktu_absen TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (sesi_id) REFERENCES sesi_absensi(id),
        FOREIGN KEY (mahasiswa_id) REFERENCES mahasiswa(id)
    )`);

    console.log("Mantap! Database 'absensi.db' dengan skema lengkap berhasil dibuat.");
});

db.close();