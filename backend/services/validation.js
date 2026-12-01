class HttpError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

function text(value, label, max = 150, optional = false) {
    if (optional && (value == null || value === ''))
        return null;

    if (typeof value !== 'string' || !value.trim() || value.trim().length > max)
        throw new HttpError(400, `${label}: informe até ${max} caracteres.`);

    return value.trim();
}

function integer(value, label, min = 1) {
    const n = typeof value === 'string' && /^\d+$/.test(value)
        ? Number(value)
        : value;

    if (!Number.isInteger(n) || n < min || n > 2147483647)
        throw new HttpError(400, `${label}: número inteiro maior ou igual a ${min}.`);

    return n;
}

function email(value) {
    const e = text(value, 'E-mail').toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e))
        throw new HttpError(400, 'E-mail inválido.');

    return e;
}

function password(value) {
    if (typeof value !== 'string' || value.length < 10 || value.length > 128)
        throw new HttpError(400, 'Senha deve ter entre 10 e 128 caracteres.');

    return value;
}

function profile(value) {
    if (!['administrador', 'gestor', 'farmaceutico'].includes(value))
        throw new HttpError(400, 'Perfil inválido.');

    return value;
}

function active(value) {
    if (value === undefined)
        return true;

    if (typeof value !== 'boolean')
        throw new HttpError(400, 'Ativo deve ser booleano.');

    return value;
}

const movementReasons = {
    entrada: [
        'fornecimento',
        'ajuste_inventario'
    ],
    saida: [
        'vencimento',
        'avaria',
        'perda',
        'devolucao_fornecedor',
        'recolhimento_analise',
        'consumo_interno',
        'ajuste_inventario'
    ]
};

function manualMovement(body) {
    const { tipo, motivo } = body;

    if (!['entrada', 'saida'].includes(tipo))
        throw new HttpError(400, 'Tipo inválido.');

    if (!movementReasons[tipo].includes(motivo))
        throw new HttpError(400, 'Motivo inválido para o tipo de movimentação.');

    const contraparte = motivo === 'ajuste_inventario'
        ? null
        : text(
            body.contraparte,
            tipo === 'entrada' ? 'Origem' : 'Destino ou local da ocorrência',
            150
        );

    const obs = text(body.observacao, 'Justificativa', 500);

    return { motivo, contraparte, obs };
}

module.exports = {
    HttpError,
    text,
    integer,
    email,
    password,
    profile,
    active,
    manualMovement
};