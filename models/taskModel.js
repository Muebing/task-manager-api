const db = require('../config/database');

// READ ALL TASKS WITH PAGINATION, SEARCH, FILTER
const getAllTasks = async (userId, params = {}) => {
    const { page = 1, limit = 10, search = '', status = '' } = params;

    const offset = (page - 1) * limit;

    let sql = 'SELECT * FROM tasks WHERE user_id = ?';
    let countSql = 'SELECT COUNT(*) AS total FROM tasks WHERE user_id = ?';

    const values = [userId];
    const countValues = [userId];

    if (search) {
        sql += ' AND judul LIKE ?';
        countSql += ' AND judul LIKE ?';

        values.push(`%${search}%`);
        countValues.push(`%${search}%`);
    }

    if (status) {
        sql += ' AND status = ?';
        countSql += ' AND status = ?';

        values.push(status);
        countValues.push(status);
    }

    const [countResult] = await db.promise().query(countSql, countValues);
    const total = countResult[0].total;

    sql += ' ORDER BY id DESC LIMIT ? OFFSET ?';
    values.push(Number(limit), Number(offset));

    const [results] = await db.promise().query(sql, values);

    return {
        data: results,
        total
    };
};

// READ TASK BY ID AND USER ID
const getTaskById = async (id, userId) => {
    const sql = 'SELECT * FROM tasks WHERE id = ? AND user_id = ?';
    const [results] = await db.promise().query(sql, [id, userId]);

    return results;
};

// CREATE TASK
const createTask = async (data, userId) => {
    const sql = `
        INSERT INTO tasks (judul, deskripsi, status, deadline, user_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    const [results] = await db.promise().query(sql, [
        data.judul,
        data.deskripsi,
        data.status,
        data.deadline,
        userId
    ]);

    return results;
};

// UPDATE TASK
const updateTask = async (id, data, userId) => {
    const sql = `
        UPDATE tasks
        SET judul = ?, deskripsi = ?, status = ?, deadline = ?
        WHERE id = ? AND user_id = ?
    `;

    const [results] = await db.promise().query(sql, [
        data.judul,
        data.deskripsi,
        data.status,
        data.deadline,
        id,
        userId
    ]);

    return results;
};

// DELETE TASK
const deleteTask = async (id, userId) => {
    const sql = 'DELETE FROM tasks WHERE id = ? AND user_id = ?';
    const [results] = await db.promise().query(sql, [id, userId]);

    return results;
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};