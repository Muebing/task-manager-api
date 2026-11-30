require('dotenv').config({ quiet: true });

const request = require('supertest');
const app = require('../app');
const db = require('../config/database');

describe('Task API', () => {
    let tokenA;
    let tokenB;
    let taskIdA;

    const userA = {
        nama: 'Task User A',
        email: 'taskusera@example.com',
        password: 'password123'
    };

    const userB = {
        nama: 'Task User B',
        email: 'taskuserb@example.com',
        password: 'password123'
    };

    // REGISTER & LOGIN USERS
    beforeAll(async () => {
        // CLEANUP TEST USERS
        await db.promise().query(
            'DELETE FROM users WHERE email IN (?, ?)',
            [userA.email, userB.email]
        );

        // REGISTER USER A
        await request(app)
            .post('/api/register')
            .send(userA);

        // REGISTER USER B
        await request(app)
            .post('/api/register')
            .send(userB);

        // LOGIN USER A
        const loginA = await request(app)
            .post('/api/login')
            .send({
                email: userA.email,
                password: userA.password
            });

        tokenA = loginA.body.token;

        // LOGIN USER B
        const loginB = await request(app)
            .post('/api/login')
            .send({
                email: userB.email,
                password: userB.password
            });

        tokenB = loginB.body.token;
    });

    // CLEANUP AFTER TEST
    afterAll(async () => {
        await db.promise().query(
            'DELETE FROM users WHERE email IN (?, ?)',
            [userA.email, userB.email]
        );
    });

    // TEST AUTHENTICATION
    test('GET tasks tanpa token ditolak', async () => {
        const response = await request(app)
            .get('/api/tasks');

        expect(response.statusCode).toBe(401);
    });

    // CREATE TASK
    test('User A berhasil membuat task', async () => {
        const response = await request(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({
                judul: 'Task Automated Testing',
                deskripsi: 'Testing create task',
                status: 'pending',
                deadline: '2026-12-01'
            });

        expect(response.statusCode).toBe(201);

        expect(response.body.data).toHaveProperty('id');

        taskIdA = response.body.data.id;
    });

    // READ ALL TASKS
    test('User A hanya melihat task miliknya', async () => {
        const response = await request(app)
            .get('/api/tasks')
            .set('Authorization', `Bearer ${tokenA}`);

        expect(response.statusCode).toBe(200);

        expect(
            response.body.data.some(task => task.id === taskIdA)
        ).toBe(true);
    });

    // READ TASK BY ID
    test('User A berhasil mengambil task berdasarkan ID', async () => {
        const response = await request(app)
            .get(`/api/tasks/${taskIdA}`)
            .set('Authorization', `Bearer ${tokenA}`);

        expect(response.statusCode).toBe(200);

        expect(response.body.data.id).toBe(taskIdA);
    });

    // UPDATE TASK
    test('User A berhasil mengupdate task', async () => {
        const response = await request(app)
            .put(`/api/tasks/${taskIdA}`)
            .set('Authorization', `Bearer ${tokenA}`)
            .send({
                judul: 'Task berhasil diupdate',
                deskripsi: 'Testing update',
                status: 'selesai',
                deadline: '2026-12-05'
            });

        expect(response.statusCode).toBe(200);
    });

    // DELETE TASK
    test('User A berhasil menghapus task', async () => {
        const response = await request(app)
            .delete(`/api/tasks/${taskIdA}`)
            .set('Authorization', `Bearer ${tokenA}`);

        expect(response.statusCode).toBe(200);
    });

    // USER OWNERSHIP
    test('User B tidak dapat mengakses task milik User A', async () => {
        // CREATE TASK FOR USER A
        const createResponse = await request(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({
                judul: 'Task rahasia User A',
                deskripsi: 'Tidak boleh diakses User B',
                status: 'pending',
                deadline: '2026-12-10'
            });

        const privateTaskId = createResponse.body.data.id;

        // USER B TRY TO ACCESS USER A TASK
        const response = await request(app)
            .get(`/api/tasks/${privateTaskId}`)
            .set('Authorization', `Bearer ${tokenB}`);

        expect(response.statusCode).toBe(404);
    });

    test('User B tidak dapat mengupdate task User A', async () => {
        const createResponse = await request(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({
                judul: 'Task User A',
                deskripsi: 'Testing unauthorized update',
                status: 'pending',
                deadline: '2026-12-10'
            });

        const privateTaskId = createResponse.body.data.id;

        const response = await request(app)
            .put(`/api/tasks/${privateTaskId}`)
            .set('Authorization', `Bearer ${tokenB}`)
            .send({
                judul: 'Diubah oleh User B',
                deskripsi: 'Tidak boleh',
                status: 'selesai',
                deadline: '2026-12-10'
            });

        expect(response.statusCode).toBe(404);
    });

    test('User B tidak dapat menghapus task User A', async () => {
        const createResponse = await request(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${tokenA}`)
            .send({
                judul: 'Task User A',
                deskripsi: 'Testing unauthorized delete',
                status: 'pending',
                deadline: '2026-12-10'
            });

        const privateTaskId = createResponse.body.data.id;

        const response = await request(app)
            .delete(`/api/tasks/${privateTaskId}`)
            .set('Authorization', `Bearer ${tokenB}`);

        expect(response.statusCode).toBe(404);
    });
});