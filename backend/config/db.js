require('dotenv').config({ quiet: true });

const { Pool } = require('pg');

const pool = new Pool({
    max: 10,
    connectionTimeoutMillis: 5000,
    idleTimeoutMillis: 30000
});

pool.on('error', err => {
    console.error('Conexão ociosa PostgreSQL:', err.message);
});

async function transaction(work) {
    const client = await pool.connect();

    try {
        await client.query('BEGIN');

        const result = await work(client);

        await client.query('COMMIT');

        return result;
    } catch (err) {
        await client.query('ROLLBACK');

        throw err;
    } finally {
        client.release();
    }
}

module.exports = { pool, transaction };