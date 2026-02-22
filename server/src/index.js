const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const path = require('path');
const env = require('./config/env');
const errorHandler = require('./middleware/errorHandler');
const notFound = require('./middleware/notFound');

const app = express();

// Security & parsing middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({
    origin: env.NODE_ENV === 'development' ? 'http://localhost:3000' : true,
    credentials: true,
}));
app.use(morgan(env.NODE_ENV === 'development' ? 'dev' : 'combined'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// API routes
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        data: {
            status: 'ok',
            timestamp: new Date().toISOString(),
            environment: env.NODE_ENV,
        },
    });
});

// Mount API routes here (added in Plan 1.3)
// app.use('/api/auth', require('./routes/auth'));

// Serve React static files in production
if (env.NODE_ENV === 'production') {
    const publicPath = path.join(__dirname, '..', 'public');
    app.use(express.static(publicPath));

    // Catch-all: serve React app for non-API routes
    app.get('*', (req, res) => {
        res.sendFile(path.join(publicPath, 'index.html'));
    });
}

// Error handling
app.use(notFound);
app.use(errorHandler);

// Start server
const PORT = env.PORT;
app.listen(PORT, () => {
    console.log(`
  ╔═══════════════════════════════════════╗
  ║   🏋️  GymPulse API Server            ║
  ║   Port: ${PORT}                         ║
  ║   Mode: ${env.NODE_ENV.padEnd(25)}║
  ╚═══════════════════════════════════════╝
  `);
});

module.exports = app;
