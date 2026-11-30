require('dotenv').config({ quiet: true });

const request = require('supertest');
const app = require('../app');
const db = require('../config/database');

describe('Authentication API', () => {
    const testUser = {
        nama: 'Testing User',
        email: 'testing@example.com',
        password: 'password123'
    };

    beforeAll(async () => {
        await db.promise().query('DELETE FROM tasks');
        await db.promise().query('DELETE FROM users');
    });

    afterAll(async () => {
        await db.promise().query('DELETE FROM tasks');
        await db.promise().query('DELETE FROM users');

        await db.promise().end();
    });

    test('Register berhasil', async () => {
        const response = await request(app)
            .post('/api/register')
            .send(testUser);

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe('Registrasi berhasil');
        expect(response.body.data).toHaveProperty('id');
        expect(response.body.data.email).toBe(testUser.email);
    });

    test('Register dengan email yang sama ditolak', async () => {
        const response = await request(app)
            .post('/api/register')
            .send(testUser);

        expect(response.statusCode).toBe(409);
        expect(response.body.message).toBe('Email sudah terdaftar');
    });

    test('Login berhasil', async () => {
        const response = await request(app)
            .post('/api/login')
            .send({
                email: testUser.email,
                password: testUser.password
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe('Login berhasil');
        expect(response.body).toHaveProperty('token');
    });

    test('Login dengan password salah ditolak', async () => {
        const response = await request(app)
            .post('/api/login')
            .send({
                email: testUser.email,
                password: 'passwordsalah'
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.message).toBe('Email atau password salah');
    });
});