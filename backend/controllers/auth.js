const { pool } = require('../config/db');
const { email, HttpError } = require('../services/validation');
const { verifyPassword, hashPassword } = require('../services/password');
const { issue, revoke } = require('../middlewares/auth');
const attempts = new Map();
const dummyHash = hashPassword('invalid-placeholder-credential');
async function login(req, res) {
    const address = req.ip;
    const now = Date.now();
    for (const [k, v] of attempts)
        if (v.until < now)
            attempts.delete(k);
    const bucket = attempts.get(address) || { count: 0, until: now + 60000 };
    if (bucket.count >= 12)
        throw new HttpError(429, 'Muitas tentativas. Aguarde um minuto.');
    bucket.count++;
    attempts.set(address, bucket);
    const e = email(req.body?.email);
    const p = req.body?.senha;
    if (typeof p !== 'string' || p.length > 128)
        throw new HttpError(400, 'Senha inválida.');
    const { rows } = await pool.query('SELECT id,nome,email,perfil,ativo,senha_hash FROM usuarios WHERE lower(email)=$1', [e]);
    const user = rows[0];
    const valid = await verifyPassword(p, user?.senha_hash || await dummyHash);
    if (!user || !user.ativo || !valid)
        throw new HttpError(401, 'Credenciais inválidas.');
    attempts.delete(address);
    const { senha_hash, ...safe } = user;
    res.json({ token: issue(user.id), usuario: safe });
}
function me(req, res) { res.json(req.user); }
function logout(req, res) { revoke(req); res.status(204).end(); }
module.exports = { login, me, logout };
