// Teste real contra API e PostgreSQL locais. Cria registros fictícios com sufixo único e preserva histórico.
require('dotenv').config({ quiet: true });
const assert = require('node:assert/strict');
const base = `http://127.0.0.1:${process.env.PORT || 3000}/api`;
let token;
async function call(path, method = 'GET', body, status = 200, auth = token) { const response = await fetch(base + path, { method, headers: { ...(auth ? { Authorization: `Bearer ${auth}` } : {}), ...(body ? { 'Content-Type': 'application/json' } : {}) }, ...(body ? { body: JSON.stringify(body) } : {}) }); const data = response.status === 204 ? null : await response.json(); assert.equal(response.status, status, `${method} ${path}: ${JSON.stringify(data)}`); return data; }
async function main() {
    const suffix = Date.now();
    await call('/health');
    await call('/medicamentos', 'GET', null, 401, '');
    const login = await call('/auth/login', 'POST', { email: process.env.DEMO_ADMIN_EMAIL || 'admin@farmanorte.test', senha: process.env.DEMO_ADMIN_PASSWORD });
    token = login.token;
    await call('/auth/me');
    const u = await call('/unidades', 'POST', { nome: `Teste origem ${suffix}`, municipio: 'Itacoatiara', endereco: 'Exemplo' }, 201), v = await call('/unidades', 'POST', { nome: `Teste destino ${suffix}`, municipio: 'Manaus', endereco: 'Exemplo' }, 201);
    const m = await call('/medicamentos', 'POST', { nome: `Teste ${suffix}`, concentracao: '100 mg', apresentacao: 'Comprimido' }, 201);
    const temp = await call('/medicamentos', 'POST', { nome: `Temporário ${suffix}`, concentracao: '100 mg', apresentacao: 'Comprimido' }, 201);
    await call(`/medicamentos/${temp.id}`);
    await call(`/medicamentos/${temp.id}`, 'PUT', { nome: `Temporário editado ${suffix}`, concentracao: '200 mg', apresentacao: 'Cápsula' });
    await call(`/medicamentos/${temp.id}`, 'DELETE', null, 204);
    await call(`/medicamentos/${temp.id}`, 'GET', null, 404);
    const account = await call('/usuarios', 'POST', { nome: 'Farmacêutico de teste', email: `teste${suffix}@farmanorte.test`, senha: 'Demo-Teste-2026!', perfil: 'farmaceutico' }, 201);
    const pharm = (await call('/auth/login', 'POST', { email: account.email, senha: 'Demo-Teste-2026!' })).token;
    await call('/medicamentos', 'POST', { nome: 'bloqueado' }, 403, pharm);
    await call('/movimentacoes', 'POST', { unidade_id: u.id, medicamento_id: m.id, quantidade: 20, tipo: 'entrada' }, 201);
    await call('/transferencias', 'POST', { unidade_origem_id: u.id, unidade_destino_id: v.id, medicamento_id: m.id, quantidade: 5 }, 201);
    await call('/transferencias', 'POST', { unidade_origem_id: u.id, unidade_destino_id: v.id, medicamento_id: m.id, quantidade: 99 }, 409);
    const receipt = { tipo: 'image/png', base64: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aY9sAAAAASUVORK5CYII=' };
    const d = await call('/dispensacoes', 'POST', { unidade_id: u.id, medicamento_id: m.id, quantidade: 2, paciente_nome: 'Paciente fictício', receita: receipt }, 201, pharm);
    const downloaded = await fetch(`${base}/dispensacoes/${d.registro.id}/receita`, { headers: { Authorization: `Bearer ${pharm}` } });
    assert.equal(downloaded.status, 200);
    assert.deepEqual(Buffer.from(await downloaded.arrayBuffer()), Buffer.from(receipt.base64, 'base64'));
    const stocks = await call('/estoques');
    assert.equal(stocks.find(x => x.unidade_id === u.id && x.medicamento_id === m.id).quantidade, 13);
    assert.equal(stocks.find(x => x.unidade_id === v.id && x.medicamento_id === m.id).quantidade, 5);
    await call('/dashboard');
    await call('/movimentacoes');
    await call('/auth/logout', 'POST', null, 204);
    await call('/auth/me', 'GET', null, 401);
    console.log('Integração aprovada: login, CRUD, RBAC, estoque, transferência, dispensação, anexo e logout. Registros fictícios preservados.');
}
main().catch(e => { console.error(e); process.exitCode = 1; });
