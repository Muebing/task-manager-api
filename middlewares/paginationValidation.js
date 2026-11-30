const validatePagination = (req, res, next) => {
    const page = Number(req.query.page || 1);
    const limit = Number(req.query.limit || 10);

    if (!Number.isInteger(page) || page < 1) {
        return res.status(400).json({
            message: 'Page harus berupa angka minimal 1'
        });
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
        return res.status(400).json({
            message: 'Limit harus berupa angka antara 1 sampai 100'
        });
    }

    next();
};

module.exports = validatePagination;