const userModel = require('../models/userModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REGISTER
const register = async (req, res, next) => {
    try {
        const { nama, email, password } = req.body;

        // VALIDASI
        if (!nama || nama.trim() === '') {
            return res.status(400).json({
                message: 'Nama wajib diisi'
            });
        }

        if (!email || email.trim() === '') {
            return res.status(400).json({
                message: 'Email wajib diisi'
            });
        }

        if (!password || password.length < 6) {
            return res.status(400).json({
                message: 'Password minimal 6 karakter'
            });
        }

        // CEK EMAIL
        const existingUser = await userModel.getUserByEmail(email);

        if (existingUser.length > 0) {
            return res.status(409).json({
                message: 'Email sudah terdaftar'
            });
        }

        // HASH PASSWORD
        const hashedPassword = await bcrypt.hash(password, 10);

        // SIMPAN USER
        const data = {
            nama,
            email,
            password: hashedPassword
        };

        const results = await userModel.createUser(data);

        res.status(201).json({
            message: 'Registrasi berhasil',
            data: {
                id: results.insertId,
                nama,
                email
            }
        });
    } catch (err) {
        next(err);
    }
};

// LOGIN
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email dan password wajib diisi'
            });
        }

        // CARI USER
        const results = await userModel.getUserByEmail(email);

        if (results.length === 0) {
            return res.status(401).json({
                message: 'Email atau password salah'
            });
        }

        const user = results[0];

        // CEK PASSWORD
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: 'Email atau password salah'
            });
        }

        // BUAT JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || '1d'
            }
        );

        res.status(200).json({
            message: 'Login berhasil',
            token
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    register,
    login
};