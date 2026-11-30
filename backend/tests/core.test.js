const test = require('node:test');
const assert = require('node:assert/strict');
const { integer, email, profile, password } = require('../services/validation');
const { hashPassword, verifyPassword } = require('../services/password');
const { decodeReceipt } = require('../services/receipt');
test('quantidades inteiras e positivas', () => { assert.equal(integer('12', 'Quantidade'), 12); for (const n of [0, -1, 1.5, '', null])
    assert.throws(() => integer(n, 'Quantidade')); });
test('normaliza e-mail e valida perfil', () => { assert.equal(email(' ADMIN@EXEMPLO.COM '), 'admin@exemplo.com'); assert.throws(() => profile('superuser')); assert.equal(profile('farmaceutico'), 'farmaceutico'); assert.throws(() => password('123')); });
test('hash salgado e verificação', async () => { const a = await hashPassword('exemplo123!'), b = await hashPassword('exemplo123!'); assert.notEqual(a, b); assert.equal(await verifyPassword('exemplo123!', a), true); assert.equal(await verifyPassword('errada', a), false); });
test('valida anexo por assinatura', () => { assert.equal(decodeReceipt({ tipo: 'application/pdf', base64: Buffer.from('%PDF-1.4').toString('base64') }).ext, 'pdf'); assert.throws(() => decodeReceipt({ tipo: 'image/png', base64: Buffer.from('not png').toString('base64') })); });
