require('dotenv').config({ quiet: true });

const assert = require('node:assert/strict');

const base = `http://127.0.0.1:${process.env.PORT || 3000}/api`;

let token;

async function call(path, method = 'GET', body, status = 200, auth = token) {
    const response = await fetch(base + path, {
        method,
        headers: {
            ...(auth ? { Authorization: `Bearer ${auth}` } : {}),
            ...(body ? { 'Content-Type': 'application/json' } : {})
        },
        ...(body ? { body: JSON.stringify(body) } : {})
    });

    const data = response.status === 204
        ? null
        : await response.json();

    assert.equal(
        response.status,
        status,
        `${method} ${path}: ${JSON.stringify(data)}`
    );

    return data;
}

async function main() {
    const suffix = Date.now();

    await call('/health');

    await call('/medicamentos', 'GET', null, 401, '');

    const login = await call('/auth/login', 'POST', {
        email: process.env.DEMO_ADMIN_EMAIL || 'admin@farmanorte.test',
        senha: process.env.DEMO_ADMIN_PASSWORD
    });

    token = login.token;

    await call('/auth/me');

    console.log('[OK] Autenticacao e acesso protegido');

    const u = await call('/unidades', 'POST', {
        nome: `Teste origem ${suffix}`,
        municipio: 'Itacoatiara',
        endereco: 'Exemplo'
    }, 201);

    const v = await call('/unidades', 'POST', {
        nome: `Teste destino ${suffix}`,
        municipio: 'Manaus',
        endereco: 'Exemplo'
    }, 201);

    const m = await call('/medicamentos', 'POST', {
        nome: `Teste ${suffix}`,
        concentracao: '100 mg',
        apresentacao: 'Comprimido'
    }, 201);

    const temp = await call('/medicamentos', 'POST', {
        nome: `Temporário ${suffix}`,
        concentracao: '100 mg',
        apresentacao: 'Comprimido'
    }, 201);

    await call(`/medicamentos/${temp.id}`);

    await call(`/medicamentos/${temp.id}`, 'PUT', {
        nome: `Temporário editado ${suffix}`,
        concentracao: '200 mg',
        apresentacao: 'Cápsula'
    });

    await call(`/medicamentos/${temp.id}`, 'DELETE', null, 204);

    await call(`/medicamentos/${temp.id}`, 'GET', null, 404);

    console.log('[OK] CRUD de medicamentos e cadastro de unidades');

    const account = await call('/usuarios', 'POST', {
        nome: 'Farmacêutico de teste',
        email: `teste${suffix}@farmanorte.test`,
        senha: 'Demo-Teste-2026!',
        perfil: 'farmaceutico'
    }, 201);

    const pharm = (await call('/auth/login', 'POST', {
        email: account.email,
        senha: 'Demo-Teste-2026!'
    })).token;

    await call('/medicamentos', 'POST', {
        nome: 'bloqueado'
    }, 403, pharm);

    const entrada = {
        unidade_id: u.id,
        medicamento_id: m.id,
        quantidade: 20,
        tipo: 'entrada',
        motivo: 'fornecimento',
        contraparte: 'Fornecedor fictício',
        observacao: 'Recebimento para teste de integração'
    };

    await call('/movimentacoes', 'POST', entrada, 403, pharm);

    console.log('[OK] Controle de permissoes por perfil');

    await call('/movimentacoes', 'POST', {
        ...entrada,
        motivo: ''
    }, 400);

    await call('/movimentacoes', 'POST', {
        ...entrada,
        motivo: 'vencimento'
    }, 400);

    await call('/movimentacoes', 'POST', {
        ...entrada,
        contraparte: ''
    }, 400);

    await call('/movimentacoes', 'POST', {
        ...entrada,
        observacao: ''
    }, 400);

    console.log('[OK] Movimentacoes invalidas recusadas');

    const e = await call('/movimentacoes', 'POST', entrada, 201);

    assert.equal(e.saldo, 20);
    assert.equal(e.registro.motivo, 'fornecimento');
    assert.equal(e.registro.contraparte, entrada.contraparte);
    assert.equal(e.registro.observacao, entrada.observacao);

    console.log('[OK] Entrada classificada e origem registrada');

    const saida = {
        unidade_id: u.id,
        medicamento_id: m.id,
        quantidade: 2,
        tipo: 'saida',
        motivo: 'avaria',
        contraparte: 'Setor responsável fictício',
        observacao: 'Avaria simulada para teste'
    };

    const s = await call('/movimentacoes', 'POST', saida, 201);

    assert.equal(s.saldo, 18);
    assert.equal(s.registro.motivo, 'avaria');
    assert.equal(s.registro.contraparte, saida.contraparte);
    assert.equal(s.registro.observacao, saida.observacao);

    console.log('[OK] Saida classificada e destino registrado');

    await call('/movimentacoes', 'POST', {
        ...saida,
        quantidade: 99
    }, 409);

    console.log('[OK] Bloqueio de saida com saldo insuficiente');

    const ajuste = await call('/movimentacoes', 'POST', {
        unidade_id: u.id,
        medicamento_id: m.id,
        quantidade: 2,
        tipo: 'entrada',
        motivo: 'ajuste_inventario',
        observacao: 'Diferença simulada na contagem física'
    }, 201);

    assert.equal(ajuste.saldo, 20);
    assert.equal(ajuste.registro.motivo, 'ajuste_inventario');
    assert.equal(ajuste.registro.contraparte, null);

    console.log('[OK] Ajuste de inventario sem contraparte');

    const t = await call('/transferencias', 'POST', {
        unidade_origem_id: u.id,
        unidade_destino_id: v.id,
        medicamento_id: m.id,
        quantidade: 5
    }, 201);

    assert.equal(t.saldo_origem, 15);
    assert.equal(t.saldo_destino, 5);

    await call('/transferencias', 'POST', {
        unidade_origem_id: u.id,
        unidade_destino_id: v.id,
        medicamento_id: m.id,
        quantidade: 99
    }, 409);

    console.log('[OK] Transferencia entre unidades');

    const receipt = {
        tipo: 'image/png',
        base64: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aY9sAAAAASUVORK5CYII='
    };

    const d = await call('/dispensacoes', 'POST', {
        unidade_id: u.id,
        medicamento_id: m.id,
        quantidade: 2,
        paciente_nome: 'Paciente fictício',
        receita: receipt
    }, 201, pharm);

    assert.equal(d.saldo, 13);

    const downloaded = await fetch(
        `${base}/dispensacoes/${d.registro.id}/receita`,
        {
            headers: {
                Authorization: `Bearer ${pharm}`
            }
        }
    );

    assert.equal(downloaded.status, 200);

    assert.deepEqual(
        Buffer.from(await downloaded.arrayBuffer()),
        Buffer.from(receipt.base64, 'base64')
    );

    console.log('[OK] Dispensacao e download da receita');

    const stocks = await call('/estoques');

    assert.equal(
        stocks.find(x =>
            x.unidade_id === u.id &&
            x.medicamento_id === m.id
        ).quantidade,
        13
    );

    assert.equal(
        stocks.find(x =>
            x.unidade_id === v.id &&
            x.medicamento_id === m.id
        ).quantidade,
        5
    );

    console.log('[OK] Saldos finais conferidos no PostgreSQL');

    const history = (await call('/movimentacoes')).filter(
        x => x.medicamento_id === m.id
    );

    assert.equal(history.length, 6);

    const entradaHistorico = history.find(
        x => x.id === e.registro.id
    );

    assert.equal(entradaHistorico.motivo, 'fornecimento');
    assert.equal(entradaHistorico.contraparte, entrada.contraparte);
    assert.equal(entradaHistorico.observacao, entrada.observacao);

    const saidaHistorico = history.find(
        x => x.id === s.registro.id
    );

    assert.equal(saidaHistorico.motivo, 'avaria');
    assert.equal(saidaHistorico.contraparte, saida.contraparte);
    assert.equal(saidaHistorico.observacao, saida.observacao);

    const adjustmentHistory = history.find(
        x => x.id === ajuste.registro.id
    );

    assert.equal(adjustmentHistory.motivo, 'ajuste_inventario');
    assert.equal(adjustmentHistory.contraparte, null);

    const transfers = history.filter(
        x => x.transferencia_id === t.registro.id
    );

    assert.equal(transfers.length, 2);

    assert.equal(
        transfers.find(x => x.tipo === 'saida').unidade_id,
        u.id
    );

    assert.equal(
        transfers.find(x => x.tipo === 'entrada').unidade_id,
        v.id
    );

    const dispensing = history.find(
        x => x.dispensacao_id === d.registro.id
    );

    assert.equal(dispensing.tipo, 'saida');
    assert.equal(dispensing.quantidade, 2);

    console.log('[OK] Historico e rastreabilidade das movimentacoes');

    await call('/dashboard');

    await call('/auth/logout', 'POST', null, 204);

    await call('/auth/me', 'GET', null, 401);

    console.log('[OK] Dashboard e encerramento da sessao');

    console.log('');
    console.log('INTEGRACAO APROVADA COM SUCESSO!');
    console.log('Registros ficticios preservados para auditoria.');
}

main().catch(e => {
    console.error(e);
    process.exitCode = 1;
});