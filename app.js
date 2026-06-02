// server.js
import express from 'express';
import { createPool } from 'mariadb';

const app = express();
const port = 8089; // Port bisa diganti sesuai kebutuhan

// Koneksi ke database
const pool = createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "restoran_db",
    connectionLimit: 10,
    acquireTimeout: 10000,
    connectTimeout: 10000
});

const releaseConnection = async (conn) => {
    if (!conn) return;
    try {
        await conn.release();
    } catch (releaseErr) {
        console.error('Gagal melepaskan koneksi:', releaseErr);
    }
};

// Middleware
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.static('public')); // Untuk file statis seperti CSS
app.set('view engine', 'ejs'); // Set EJS sebagai template engine

// --- Rute-Rute ---

// Tampilkan semua pesanan
app.get('/', async (req, res) => {
    let conn;
    try {
        conn = await pool.getConnection();
        const rows = await conn.query("SELECT * FROM pesanan ORDER BY id ASC");
        res.render('index', { title: 'Daftar Pesanan', pesananList: rows });
    } catch (err) {
        console.error(err);
        res.status(500).send('Terjadi kesalahan saat mengambil data.');
    } finally {
        await releaseConnection(conn);
    }
});

// Tampilkan form tambah pesanan
app.get('/add', (req, res) => {
    res.render('add', { title: 'Tambah Pesanan Baru' });
});

// Proses tambah pesanan
app.post('/add', async (req, res) => {
    const { nama_pelanggan, menu, jumlah } = req.body;
    const jumlahValue = parseInt(jumlah, 10);

    if (!nama_pelanggan || !menu || Number.isNaN(jumlahValue) || jumlahValue < 1) {
        return res.status(400).send('Input tidak valid. Pastikan semua field telah diisi dengan benar.');
    }

    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query("INSERT INTO pesanan (nama_pelanggan, menu, jumlah) VALUES (?, ?, ?)", [nama_pelanggan.trim(), menu.trim(), jumlahValue]);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Terjadi kesalahan saat menambahkan data.');
    } finally {
        await releaseConnection(conn);
    }
});

// Tampilkan form edit pesanan
app.get('/edit/:id', async (req, res) => {
    const id = req.params.id;
    let conn;
    try {
        conn = await pool.getConnection();
        const row = await conn.query("SELECT * FROM pesanan WHERE id = ?", [id]);
        if (row.length === 0) {
            res.status(404).send('Pesanan tidak ditemukan.');
            return;
        }
        res.render('edit', { title: 'Edit Pesanan', pesanan: row[0] });
    } catch (err) {
        console.error(err);
        res.status(500).send('Terjadi kesalahan saat mengambil data untuk diedit.');
    } finally {
        await releaseConnection(conn);
    }
});

// Proses update pesanan
app.post('/edit/:id', async (req, res) => {
    const id = req.params.id;
    const { nama_pelanggan, menu, jumlah, status } = req.body;
    const jumlahValue = parseInt(jumlah, 10);
    const validStatuses = ['baru', 'siap', 'selesai'];

    if (!nama_pelanggan || !menu || Number.isNaN(jumlahValue) || jumlahValue < 1 || !validStatuses.includes(status)) {
        return res.status(400).send('Input tidak valid. Pastikan semua field telah diisi dengan benar.');
    }

    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query("UPDATE pesanan SET nama_pelanggan = ?, menu = ?, jumlah = ?, status = ? WHERE id = ?", [nama_pelanggan.trim(), menu.trim(), jumlahValue, status, id]);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Terjadi kesalahan saat memperbarui data.');
    } finally {
        await releaseConnection(conn);
    }
});

// Hapus pesanan
app.get('/delete/:id', async (req, res) => {
    const id = req.params.id;
    let conn;
    try {
        conn = await pool.getConnection();
        await conn.query("DELETE FROM pesanan WHERE id = ?", [id]);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).send('Terjadi kesalahan saat menghapus data.');
    } finally {
        await releaseConnection(conn);
    }
});

app.use((err, req, res, next) => {
    console.error('Unhandled server error:', err);
    res.status(500).send('Terjadi kesalahan server yang tidak terduga.');
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});