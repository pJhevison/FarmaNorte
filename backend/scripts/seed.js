const { pool, transaction } = require('../config/db');
const { hashPassword } = require('../services/password');
const { email, password } = require('../services/validation');
async function main() {
    const e = email(process.env.DEMO_ADMIN_EMAIL || 'admin@farmanorte.test'), p = password(process.env.DEMO_ADMIN_PASSWORD);
    const hash = await hashPassword(p);
    await transaction(async (c) => {
        const existing = (await c.query('SELECT id,perfil,ativo FROM usuarios WHERE lower(email)=$1', [e])).rows[0];
        let id;
        if (existing) {
            if (existing.perfil !== 'administrador' || !existing.ativo)
                throw new Error('E-mail já pertence a uma conta sem acesso administrativo.');
            id = existing.id;
        }
        else {
            id = (await c.query("INSERT INTO usuarios(nome,email,senha_hash,perfil) VALUES('Administrador de demonstração',$1,$2,'administrador') RETURNING id", [e, hash])).rows[0].id;
        }
        if (process.argv.includes('--demo')) {
            const units = [['UBS Rio Madeira (fictícia)', 'Itacoatiara', 'Rua Exemplo, 100'], ['Central Farmacêutica (fictícia)', 'Manaus', 'Avenida Exemplo, 200'], ['UBS Vila Norte (fictícia)', 'Parintins', 'Rua Exemplo, 300']];
            const meds = [['Paracetamol', 'Paracetamol', '500 mg', 'Comprimido'], ['Dipirona', 'Dipirona', '500 mg', 'Comprimido'], ['Soro fisiológico', 'Cloreto de sódio', '0,9%', 'Frasco'], ['Amoxicilina', 'Amoxicilina', '500 mg', 'Cápsula']];
            const us = [], ms = [];
            for (const u of units) {
                const old = (await c.query('SELECT id FROM unidades_saude WHERE nome=$1 AND municipio=$2', [u[0], u[1]])).rows[0];
                us.push(old?.id || (await c.query('INSERT INTO unidades_saude(nome,municipio,endereco) VALUES($1,$2,$3) RETURNING id', u)).rows[0].id);
            }
            for (const m of meds) {
                const old = (await c.query('SELECT id FROM medicamentos WHERE nome=$1 AND concentracao=$2', [m[0], m[2]])).rows[0];
                ms.push(old?.id || (await c.query('INSERT INTO medicamentos(nome,principio_ativo,concentracao,apresentacao) VALUES($1,$2,$3,$4) RETURNING id', m)).rows[0].id);
            }
            for (const [i, u] of us.entries())
                for (const [j, m] of ms.entries()) {
                    const q = (i + j) % 3 === 0 ? 6 : 80 + 10 * j;
                    const r = await c.query('INSERT INTO estoques(unidade_id,medicamento_id,quantidade) VALUES($1,$2,$3) ON CONFLICT DO NOTHING RETURNING quantidade', [u, m, q]);
                    if (r.rowCount)
                        await c.query("INSERT INTO movimentacoes(unidade_id,medicamento_id,usuario_id,tipo,quantidade,observacao) VALUES($1,$2,$3,'entrada',$4,'Saldo inicial fictício')", [u, m, id, q]);
                }
        }
    });
    console.log('Administrador disponível:', e, '(contas existentes não têm senha alterada).');
}
main().catch(e => { console.error(e.message); process.exitCode = 1; }).finally(() => pool.end());
