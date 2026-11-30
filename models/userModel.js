const db = require('../config/database');

// FIND USER BY EMAIL
const getUserByEmail = async (email) => {
    const sql = 'SELECT * FROM users WHERE email = ?';
    const [results] = await db.promise().query(sql, [email]);

    return results;
};

// CREATE USER
const createUser = async (data) => {
    const sql = `
        INSERT INTO users (nama, email, password)
        VALUES (?, ?, ?)
    `;

    const [results] = await db.promise().query(sql, [
        data.nama,
        data.email,
        data.password
    ]);

    return results;
};

module.exports = {
    getUserByEmail,
    createUser
};