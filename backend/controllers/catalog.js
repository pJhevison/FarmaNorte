const { pool } = require('../config/db');

const {
    text,
    integer,
    active,
    HttpError
} = require('../services/validation');

const {
    normalizeConcentration,
    normalizePresentation
} = require('../services/medication');

const definitions = {
    medicamentos: {
        fields: [
            'nome',
            'principio_ativo',
            'concentracao',
            'apresentacao',
            'ativo'
        ],

        parse: b => [
            text(b.nome, 'Nome'),
            text(b.principio_ativo, 'Princípio ativo', 150, true),
            normalizeConcentration(b.concentracao),
            normalizePresentation(b.apresentacao),
            active(b.ativo)
        ]
    },

    unidades_saude: {
        fields: [
            'nome',
            'municipio',
            'endereco',
            'telefone',
            'ativo'
        ],

        parse: b => [
            text(b.nome, 'Nome'),
            text(b.municipio, 'Município', 100),
            text(b.endereco, 'Endereço', 255),
            text(b.telefone, 'Telefone', 20, true),
            active(b.ativo)
        ]
    }
};

function catalog(table) {
    const def = definitions[table];

    const find = async id => {
        const { rows } = await pool.query(
            `SELECT * FROM ${table} WHERE id=$1`,
            [id]
        );

        if (!rows.length) {
            throw new HttpError(
                404,
                'Registro não encontrado.'
            );
        }

        return rows[0];
    };

    return {
        list: async (req, res) => {
            const { rows } = await pool.query(
                `SELECT * FROM ${table} ORDER BY nome,id`
            );

            res.json(rows);
        },

        get: async (req, res) => {
            const id = integer(req.params.id, 'ID');

            res.json(await find(id));
        },

        create: async (req, res) => {
            const values = def.parse(req.body || {});

            const placeholders = values.map(
                (_, i) => `$${i + 1}`
            ).join(',');

            const { rows } = await pool.query(
                `INSERT INTO ${table}
                (${def.fields.join(',')})
                VALUES (${placeholders})
                RETURNING *`,
                values
            );

            res.status(201).json(rows[0]);
        },

        update: async (req, res) => {
            const id = integer(req.params.id, 'ID');
            const values = def.parse(req.body || {});

            const fields = def.fields.map(
                (key, i) => `${key}=$${i + 1}`
            ).join(',');

            const { rows } = await pool.query(
                `UPDATE ${table}
                SET ${fields}
                WHERE id=$${values.length + 1}
                RETURNING *`,
                [...values, id]
            );

            if (!rows.length) {
                throw new HttpError(
                    404,
                    'Registro não encontrado.'
                );
            }

            res.json(rows[0]);
        },

        remove: async (req, res) => {
            const id = integer(req.params.id, 'ID');

            const { rowCount } = await pool.query(
                `DELETE FROM ${table} WHERE id=$1`,
                [id]
            );

            if (!rowCount) {
                throw new HttpError(
                    404,
                    'Registro não encontrado.'
                );
            }

            res.status(204).end();
        }
    };
}

module.exports = catalog;