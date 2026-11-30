require('dotenv').config({ quiet: true });

const express = require('express');
const cors = require('cors');
const api = require('./routes/api');
const errors = require('./middlewares/errors');

const app = express();

app.disable('x-powered-by');

app.use(cors({
    origin: [
        'http://127.0.0.1:5173',
        'http://localhost:5173',
        'http://127.0.0.1:4173',
        'http://localhost:4173'
    ]
}));

app.use(express.json({ limit: '8mb' }));

app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    res.set('X-Content-Type-Options', 'nosniff');
    next();
});

app.use('/api', api);

app.use((req, res) =>
    res.status(404).json({ erro: 'Rota não encontrada.' })
);

app.use(errors);

if (require.main === module) {
    const port = Number(process.env.PORT || 3000);

    app.listen(port, '127.0.0.1', () =>
        console.log(`FarmaNorte API: http://127.0.0.1:${port}/api/health`)
    );
}

module.exports = app;