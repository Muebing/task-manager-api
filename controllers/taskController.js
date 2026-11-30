const taskModel = require('../models/taskModel');

// READ ALL TASKS
const getTasks = async (req, res, next) => {
    try {
        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;
        const search = req.query.search || '';
        const status = req.query.status || '';

        const results = await taskModel.getAllTasks(req.user.id, {
            page,
            limit,
            search,
            status
        });

        const totalPages = Math.ceil(results.total / limit);

        res.status(200).json({
            page,
            limit,
            totalData: results.total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPrevPage: page > 1,
            search,
            status,
            data: results.data
        });
    } catch (err) {
        next(err);
    }
};

// READ TASK BY ID
const getTaskById = async (req, res, next) => {
    try {
        const { id } = req.params;

        const results = await taskModel.getTaskById(id, req.user.id);

        if (results.length === 0) {
            return res.status(404).json({
                message: 'Task tidak ditemukan'
            });
        }

        res.status(200).json({
            message: 'Berhasil mengambil data task',
            data: results[0]
        });
    } catch (err) {
        next(err);
    }
};

// CREATE TASK
const createTask = async (req, res, next) => {
    try {
        const results = await taskModel.createTask(req.body, req.user.id);

        res.status(201).json({
            message: 'Task berhasil ditambahkan',
            data: {
                id: results.insertId,
                ...req.body,
                user_id: req.user.id
            }
        });
    } catch (err) {
        next(err);
    }
};

// UPDATE TASK
const updateTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const results = await taskModel.updateTask(
            id,
            req.body,
            req.user.id
        );

        if (results.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task tidak ditemukan'
            });
        }

        res.status(200).json({
            message: 'Task berhasil diperbarui'
        });
    } catch (err) {
        next(err);
    }
};

// DELETE TASK
const deleteTask = async (req, res, next) => {
    try {
        const { id } = req.params;

        const results = await taskModel.deleteTask(id, req.user.id);

        if (results.affectedRows === 0) {
            return res.status(404).json({
                message: 'Task tidak ditemukan'
            });
        }

        res.status(200).json({
            message: 'Task berhasil dihapus'
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    getTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask
};