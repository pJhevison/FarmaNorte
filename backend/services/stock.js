const { HttpError } = require('./validation');

async function ensureStock(client, u, m) {
    const { rows } = await client.query(
        'SELECT u.ativo AS unidade,m.ativo AS medicamento FROM unidades_saude u CROSS JOIN medicamentos m WHERE u.id=$1 AND m.id=$2',
        [u, m]
    );

    if (!rows.length || !rows[0].unidade || !rows[0].medicamento)
        throw new HttpError(409, 'Unidade ou medicamento inexistente/inativo.');

    await client.query(
        'INSERT INTO estoques(unidade_id,medicamento_id) VALUES($1,$2) ON CONFLICT DO NOTHING',
        [u, m]
    );
}

async function change(client, u, m, delta) {
    const { rows } = await client.query(
        'UPDATE estoques SET quantidade=quantidade+$3, atualizado_em=CURRENT_TIMESTAMP WHERE unidade_id=$1 AND medicamento_id=$2 AND quantidade+$3>=0 RETURNING quantidade',
        [u, m, delta]
    );

    if (!rows.length)
        throw new HttpError(409, 'Saldo insuficiente para esta operação.');

    return rows[0].quantidade;
}

async function movement(client, {
    u,
    m,
    user,
    delta,
    obs = null,
    transfer = null,
    disp = null,
    motivo = null,
    contraparte = null
}) {
    const { rows } = await client.query(
        `INSERT INTO movimentacoes(
            unidade_id,
            medicamento_id,
            usuario_id,
            tipo,
            quantidade,
            observacao,
            transferencia_id,
            dispensacao_id,
            motivo,
            contraparte
        ) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
        RETURNING *`,
        [
            u,
            m,
            user,
            delta > 0 ? 'entrada' : 'saida',
            Math.abs(delta),
            obs,
            transfer,
            disp,
            motivo,
            contraparte
        ]
    );

    return rows[0];
}

module.exports = { ensureStock, change, movement };