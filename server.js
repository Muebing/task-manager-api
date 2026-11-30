require('dotenv').config();

const app = require('./app');
const db = require('./config/database');

const PORT = process.env.PORT || 3000;

// TEST DATABASE CONNECTION
db.getConnection((err, connection) => {
    if (err) {
        console.error('Database gagal terhubung:', err.message);
        return;
    }

    console.log('Database berhasil terhubung!');
    connection.release();
});

// START SERVER
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});