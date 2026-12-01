const { pool, transaction } = require('../config/db');
const { integer, text, HttpError, manualMovement } = require('../services/validation');
const { ensureStock, change, movement } = require('../services/stock');
const receipt = require('../services/receipt');

const listQueries = {
    estoques: `
        SELECT e.*,u.nome AS unidade,u.municipio,
               m.nome AS medicamento,m.concentracao
        FROM estoques e
        JOIN unidades_saude u ON u.id=e.unidade_id
        JOIN medicamentos m ON m.id=e.medicamento_id
        ORDER BY u.nome,m.nome
    `,

    movimentacoes: `
        SELECT v.*,u.nome AS unidade,
               m.nome AS medicamento,p.nome AS profissional
        FROM movimentacoes v
        JOIN unidades_saude u ON u.id=v.unidade_id
        JOIN medicamentos m ON m.id=v.medicamento_id
        JOIN usuarios p ON p.id=v.usuario_id
        ORDER BY v.id DESC
    `,

    transferencias: `
        SELECT t.*,o.nome AS origem,d.nome AS destino,
               m.nome AS medicamento,p.nome AS profissional
        FROM transferencias t
        JOIN unidades_saude o ON o.id=t.unidade_origem_id
        JOIN unidades_saude d ON d.id=t.unidade_destino_id
        JOIN medicamentos m ON m.id=t.medicamento_id
        JOIN usuarios p ON p.id=t.usuario_id
        ORDER BY t.id DESC
    `,

    dispensacoes: `
        SELECT d.*,u.nome AS unidade,
               m.nome AS medicamento,p.nome AS profissional
        FROM dispensacoes d
        JOIN unidades_saude u ON u.id=d.unidade_id
        JOIN medicamentos m ON m.id=d.medicamento_id
        JOIN usuarios p ON p.id=d.usuario_id
        ORDER BY d.id DESC
    `
};

const list = table => async (req, res) =>
    res.json((await pool.query(listQueries[table])).rows);

async function threshold(req, res) {
    const u = integer(req.params.unidade, 'Unidade');
    const m = integer(req.params.medicamento, 'Medicamento');
    const min = integer(req.body?.estoque_minimo, 'Estoque mínimo', 0);

    const result = await transaction(async c => {
        await ensureStock(c, u, m);

        return (await c.query(
            'UPDATE estoques SET estoque_minimo=$3,atualizado_em=CURRENT_TIMESTAMP WHERE unidade_id=$1 AND medicamento_id=$2 RETURNING *',
            [u, m, min]
        )).rows[0];
    });

    res.json(result);
}

async function move(req, res) {
    const b = req.body || {};

    const u = integer(b.unidade_id, 'Unidade');
    const m = integer(b.medicamento_id, 'Medicamento');
    const q = integer(b.quantidade, 'Quantidade');

    const { motivo, contraparte, obs } = manualMovement(b);

    const delta = b.tipo === 'entrada' ? q : -q;

    const result = await transaction(async c => {
        await ensureStock(c, u, m);

        const saldo = await change(c, u, m, delta);

        const registro = await movement(c, {
            u,
            m,
            user: req.user.id,
            delta,
            obs,
            motivo,
            contraparte
        });

        return { registro, saldo };
    });

    res.status(201).json(result);
}

async function transfer(req, res) {
    const b = req.body || {};

    const o = integer(b.unidade_origem_id, 'Origem');
    const d = integer(b.unidade_destino_id, 'Destino');
    const m = integer(b.medicamento_id, 'Medicamento');
    const q = integer(b.quantidade, 'Quantidade');

    if (o === d)
        throw new HttpError(400, 'Origem e destino devem ser diferentes.');

    const result = await transaction(async c => {
        for (const u of [o, d].sort((a, b) => a - b)) {
            await ensureStock(c, u, m);

            await c.query(
                'SELECT 1 FROM estoques WHERE unidade_id=$1 AND medicamento_id=$2 FOR UPDATE',
                [u, m]
            );
        }

        const saldo_origem = await change(c, o, m, -q);
        const saldo_destino = await change(c, d, m, q);

        const { rows } = await c.query(
            `INSERT INTO transferencias(
                unidade_origem_id,
                unidade_destino_id,
                medicamento_id,
                usuario_id,
                quantidade
            ) VALUES($1,$2,$3,$4,$5) RETURNING *`,
            [o, d, m, req.user.id, q]
        );

        const registro = rows[0];

        await movement(c, {
            u: o,
            m,
            user: req.user.id,
            delta: -q,
            transfer: registro.id,
            obs: 'Transferência enviada'
        });

        await movement(c, {
            u: d,
            m,
            user: req.user.id,
            delta: q,
            transfer: registro.id,
            obs: 'Transferência recebida'
        });

        return { registro, saldo_origem, saldo_destino };
    });

    res.status(201).json(result);
}

async function dispense(req, res) {
    const b = req.body || {};

    const u = integer(b.unidade_id, 'Unidade');
    const m = integer(b.medicamento_id, 'Medicamento');
    const q = integer(b.quantidade, 'Quantidade');
    const patient = text(b.paciente_nome, 'Paciente');

    const file = await receipt.save(b.receita);

    let result;

    try {
        result = await transaction(async c => {
            await ensureStock(c, u, m);

            const saldo = await change(c, u, m, -q);

            const { rows } = await c.query(
                `INSERT INTO dispensacoes(
                    paciente_nome,
                    unidade_id,
                    medicamento_id,
                    usuario_id,
                    quantidade,
                    receita_arquivo
                ) VALUES($1,$2,$3,$4,$5,$6) RETURNING *`,
                [patient, u, m, req.user.id, q, file]
            );

            const registro = rows[0];

            await movement(c, {
                u,
                m,
                user: req.user.id,
                delta: -q,
                disp: registro.id,
                obs: 'Dispensação'
            });

            return { registro, saldo };
        });

    } catch (err) {
        await receipt.remove(file);
        throw err;
    }

    res.status(201).json(result);
}

async function download(req, res) {
    const { rows } = await pool.query(
        'SELECT receita_arquivo FROM dispensacoes WHERE id=$1',
        [integer(req.params.id, 'ID')]
    );

    if (!rows.length)
        throw new HttpError(404, 'Dispensação não encontrada.');

    const file = receipt.location(rows[0].receita_arquivo);

    res.download(
        file,
        `receita-${req.params.id}.${file.split('.').pop()}`,
        err => {
            if (err && !res.headersSent)
                res.status(404).json({
                    erro: 'Arquivo não encontrado neste computador.'
                });
        }
    );
}

async function dashboard(req, res) {
    const { rows: [metrics] } = await pool.query(`
        SELECT
            (SELECT count(*)::int FROM medicamentos WHERE ativo) AS medicamentos,
            (SELECT count(*)::int FROM unidades_saude WHERE ativo) AS unidades,
            (SELECT COALESCE(sum(quantidade),0)::bigint FROM estoques) AS saldo,
            (SELECT count(*)::int FROM estoques WHERE quantidade<=estoque_minimo) AS alertas,
            (SELECT count(*)::int FROM transferencias) AS transferencias,
            (SELECT count(*)::int FROM dispensacoes) AS dispensacoes
    `);

    const low = (await pool.query(`
        SELECT e.*,u.nome AS unidade,m.nome AS medicamento
        FROM estoques e
        JOIN unidades_saude u ON u.id=e.unidade_id
        JOIN medicamentos m ON m.id=e.medicamento_id
        WHERE e.quantidade<=e.estoque_minimo
        ORDER BY e.quantidade
        LIMIT 10
    `)).rows;

    const recent = (
        await pool.query(listQueries.movimentacoes + ' LIMIT 8')
    ).rows;

    res.json({
        indicadores: metrics,
        alertas: low,
        recentes: recent
    });
}

module.exports = {
    list,
    threshold,
    move,
    transfer,
    dispense,
    download,
    dashboard
};