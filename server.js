// server.js
import express from 'express';
import mysql from 'mysql2';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

const app = express();
app.use(cors());
app.use(express.json());

// 1. Konfigurasi Koneksi Database
const db = mysql.createPool({
    host: 'localhost',       // Ganti jika hosting database berbeda
    user: 'root',            // Ganti dengan username database Anda
    password: '',            // Ganti dengan password database Anda
    database: 'db-blockminer',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Cek koneksi
db.getConnection((err, conn) => {
    if (err) {
        console.error('❌ Database connection failed:', err);
    } else {
        console.log('✅ Connected to database: db-blockminer');
        conn.release();
    }
});

// --- API ROUTES ---

// 2. API untuk Mengambil Data Produk Marketplace
app.get('/api/products', (req, res) => {
    const sql = 'SELECT * FROM marketplace_products';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 3. API untuk Mengambil Data Misi
app.get('/api/missions', (req, res) => {
    const sql = 'SELECT * FROM missions';
    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// 4. API untuk Login/Register User (Sederhana)
app.post('/api/login', (req, res) => {
    const { username } = req.body;
    // Cek apakah user ada, jika tidak buat baru (Auto-Register logic sederhana)
    const checkSql = 'SELECT * FROM users WHERE username = ?';
    
    db.query(checkSql, [username], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length > 0) {
            // User ada, kembalikan data
            res.json(results[0]);
        } else {
            // User baru, buat user
            const insertSql = 'INSERT INTO users (username, balance_coins, balance_rp) VALUES (?, 0, 0)';
            db.query(insertSql, [username], (err, result) => {
                if (err) return res.status(500).json({ error: err.message });
                // Kembalikan user yang baru dibuat
                const getUserSql = 'SELECT * FROM users WHERE id = ?';
                db.query(getUserSql, [result.insertId], (err, newUsers) => {
                     res.json(newUsers[0]);
                });
            });
        }
    });
});

// 5. API Update Balance (Contoh saat mining selesai)
app.post('/api/update-balance', (req, res) => {
    const { userId, amountCoins, amountRp } = req.body;
    const sql = 'UPDATE users SET balance_coins = balance_coins + ?, balance_rp = balance_rp + ? WHERE id = ?';
    
    db.query(sql, [amountCoins, amountRp, userId], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ success: true, message: 'Balance updated' });
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});

// API Cek User / Login Sederhana
app.post('/api/check-user', (req, res) => {
    const { username } = req.body;
    
    // Cek apakah user sudah ada
    const checkSql = 'SELECT * FROM users WHERE username = ?';
    db.query(checkSql, [username], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });

        if (results.length > 0) {
            // User lama: kembalikan datanya
            res.json(results[0]);
        } else {
            // User baru: buatkan data baru
            const insertSql = 'INSERT INTO users (username, balance_coins, balance_rp) VALUES (?, 0, 0)';
            db.query(insertSql, [username], (err, result) => {
                if (err) return res.status(500).json({ error: err.message });
                
                // Ambil data user yang baru dibuat untuk dikembalikan
                const getNewUserSql = 'SELECT * FROM users WHERE id = ?';
                db.query(getNewUserSql, [result.insertId], (err, newResults) => {
                    res.json(newResults[0]);
                });
            });
        }
    });
});