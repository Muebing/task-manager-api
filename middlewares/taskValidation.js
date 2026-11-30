const validateTask = (req, res, next) => {
    const { judul, status, deadline } = req.body;

    // VALIDASI JUDUL
    if (!judul || typeof judul !== 'string' || judul.trim() === '') {
        return res.status(400).json({
            message: 'Judul task wajib diisi dan harus berupa teks'
        });
    }

    // VALIDASI STATUS
    if (status && !['pending', 'selesai'].includes(status)) {
        return res.status(400).json({
            message: 'Status harus pending atau selesai'
        });
    }

    // VALIDASI DEADLINE
    if (deadline && isNaN(Date.parse(deadline))) {
        return res.status(400).json({
            message: 'Format deadline tidak valid'
        });
    }

    next();
};

module.exports = validateTask;