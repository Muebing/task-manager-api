const express = require('express');

const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');
const errorHandler = require('./middlewares/errorHandler');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const app = express();

app.use(express.json());

// SWAGGER
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// ROUTES
app.use('/api', authRoutes);
app.use('/api', taskRoutes);

// HOME
app.get('/', (req, res) => {
    res.json({
        message: 'Task Manager API berhasil berjalan!'
    });
});

// ERROR HANDLER
app.use(errorHandler);

module.exports = app;