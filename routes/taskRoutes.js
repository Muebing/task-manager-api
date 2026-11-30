const express = require('express');
const router = express.Router();

const taskController = require('../controllers/taskController');
const validateTask = require('../middlewares/taskValidation');
const validatePagination = require('../middlewares/paginationValidation');
const authMiddleware = require('../middlewares/authMiddleware');

/**
 * @swagger
 * /tasks:
 *   get:
 *     summary: Mengambil daftar task milik user
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Nomor halaman
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Jumlah data per halaman
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Pencarian berdasarkan judul
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, selesai]
 *         description: Filter berdasarkan status
 *     responses:
 *       200:
 *         description: Berhasil mengambil daftar task
 *       401:
 *         description: Token tidak valid
 */
router.get('/tasks', authMiddleware, validatePagination, taskController.getTasks);

/**
 * @swagger
 * /tasks/{id}:
 *   get:
 *     summary: Mengambil task berdasarkan ID
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Task ditemukan
 *       404:
 *         description: Task tidak ditemukan
 *       401:
 *         description: Token tidak valid
 */
router.get('/tasks/:id', authMiddleware, taskController.getTaskById);

/**
 * @swagger
 * /tasks:
 *   post:
 *     summary: Membuat task baru
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - judul
 *             properties:
 *               judul:
 *                 type: string
 *                 example: Belajar Node.js
 *               deskripsi:
 *                 type: string
 *                 example: Belajar Express dan MySQL
 *               status:
 *                 type: string
 *                 enum: [pending, selesai]
 *                 example: pending
 *               deadline:
 *                 type: string
 *                 format: date
 *                 example: 2026-12-01
 *     responses:
 *       201:
 *         description: Task berhasil ditambahkan
 *       400:
 *         description: Validasi gagal
 *       401:
 *         description: Token tidak valid
 */
router.post('/tasks', authMiddleware, validateTask, taskController.createTask);

/**
 * @swagger
 * /tasks/{id}:
 *   put:
 *     summary: Memperbarui task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - judul
 *             properties:
 *               judul:
 *                 type: string
 *               deskripsi:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [pending, selesai]
 *               deadline:
 *                 type: string
 *                 format: date
 *                 example: 2026-12-01
 *     responses:
 *       200:
 *         description: Task berhasil diperbarui
 *       404:
 *         description: Task tidak ditemukan
 *       401:
 *         description: Token tidak valid
 */
router.put('/tasks/:id', authMiddleware, validateTask, taskController.updateTask);

/**
 * @swagger
 * /tasks/{id}:
 *   delete:
 *     summary: Menghapus task
 *     tags: [Tasks]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Task berhasil dihapus
 *       404:
 *         description: Task tidak ditemukan
 *       401:
 *         description: Token tidak valid
 */
router.delete('/tasks/:id', authMiddleware, taskController.deleteTask);

module.exports = router;