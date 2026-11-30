const { pool } = require('../config/db');
const { text, email, password, profile, active, integer, HttpError } = require('../services/validation');
const { hashPassword } = require('../services/password');
const { revokeUser } = require('../middlewares/auth');
const columns = 'id,nome,email,perfil,ativo,criado_em';
async function list(req, res) { res.json((await pool.query(`SELECT ${columns} FROM usuarios ORDER BY nome,id`)).rows); }
async function get(req, res) { const { rows } = await pool.query(`SELECT ${columns} FROM usuarios WHERE id=$1`, [integer(req.params.id, 'ID')]); if (!rows.length)
    throw new HttpError(404, 'Usuário não encontrado.'); res.json(rows[0]); }
async function create(req, res) { const b = req.body || {}; const values = [text(b.nome, 'Nome'), email(b.email), await hashPassword(password(b.senha)), profile(b.perfil), active(b.ativo)]; const { rows } = await pool.query(`INSERT INTO usuarios(nome,email,senha_hash,perfil,ativo) VALUES($1,$2,$3,$4,$5) RETURNING ${columns}`, values); res.status(201).json(rows[0]); }
async function update(req, res) { const id = integer(req.params.id, 'ID'), b = req.body || {}; const p = profile(b.perfil), a = active(b.ativo); if (id === req.user.id && (!a || p !== 'administrador'))
    throw new HttpError(400, 'Não é possível retirar seu próprio acesso administrativo.'); const values = [text(b.nome, 'Nome'), email(b.email), p, a, b.senha ? await hashPassword(password(b.senha)) : null, id]; const { rows } = await pool.query(`UPDATE usuarios SET nome=$1,email=$2,perfil=$3,ativo=$4,senha_hash=COALESCE($5,senha_hash) WHERE id=$6 RETURNING ${columns}`, values); if (!rows.length)
    throw new HttpError(404, 'Usuário não encontrado.'); if (b.senha || !a)
    revokeUser(id); res.json(rows[0]); }
async function remove(req, res) { const id = integer(req.params.id, 'ID'); if (id === req.user.id)
    throw new HttpError(400, 'Não é possível excluir sua própria conta.'); const { rowCount } = await pool.query('DELETE FROM usuarios WHERE id=$1', [id]); if (!rowCount)
    throw new HttpError(404, 'Usuário não encontrado.'); revokeUser(id); res.status(204).end(); }
module.exports = { list, get, create, update, remove };
