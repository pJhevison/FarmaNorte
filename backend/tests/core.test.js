const test = require('node:test');
const assert = require('node:assert/strict');

const {
    integer,
    email,
    profile,
    password,
    manualMovement
} = require('../services/validation');

const {
    hashPassword,
    verifyPassword
} = require('../services/password');

const { decodeReceipt } = require('../services/receipt');

test('quantidades inteiras e positivas', () => {
    assert.equal(integer('12', 'Quantidade'), 12);

    for (const n of [0, -1, 1.5, '', null])
        assert.throws(() => integer(n, 'Quantidade'));
});

test('normaliza e-mail e valida perfil', () => {
    assert.equal(
        email(' ADMIN@EXEMPLO.COM '),
        'admin@exemplo.com'
    );

    assert.throws(() => profile('superuser'));
    assert.equal(profile('farmaceutico'), 'farmaceutico');
    assert.throws(() => password('123'));
});

test('hash salgado e verificação', async () => {
    const a = await hashPassword('exemplo123!');
    const b = await hashPassword('exemplo123!');

    assert.notEqual(a, b);
    assert.equal(await verifyPassword('exemplo123!', a), true);
    assert.equal(await verifyPassword('errada', a), false);
});

test('valida anexo por assinatura', () => {
    assert.equal(
        decodeReceipt({
            tipo: 'application/pdf',
            base64: Buffer.from('%PDF-1.4').toString('base64')
        }).ext,
        'pdf'
    );

    assert.throws(() =>
        decodeReceipt({
            tipo: 'image/png',
            base64: Buffer.from('not png').toString('base64')
        })
    );
});

test('classifica movimentações manuais e exige justificativa', () => {
    const entrada = {
        tipo: 'entrada',
        motivo: 'fornecimento',
        contraparte: 'Fornecedor fictício',
        observacao: 'Recebimento'
    };

    assert.deepEqual(manualMovement(entrada), {
        motivo: 'fornecimento',
        contraparte: 'Fornecedor fictício',
        obs: 'Recebimento'
    });

    const saida = {
        tipo: 'saida',
        motivo: 'avaria',
        contraparte: 'Setor fictício',
        observacao: 'Avaria simulada'
    };

    assert.equal(manualMovement(saida).motivo, 'avaria');

    for (const b of [
        { ...entrada, motivo: 'vencimento' },
        { ...saida, motivo: 'transferencia' },
        { ...saida, contraparte: '' },
        { ...saida, observacao: ' ' },
        { ...saida, tipo: 'outro' }
    ]) {
        assert.throws(() => manualMovement(b), {
            status: 400
        });
    }

    assert.equal(
        manualMovement({
            tipo: 'saida',
            motivo: 'ajuste_inventario',
            observacao: 'Diferença na contagem'
        }).contraparte,
        null
    );
});