const { randomBytes, createHash } = require('node:crypto');
const { pool } = require('../config/db');
const { HttpError } = require('../services/validation');
const sessions = new Map();
const digest = token => createHash('sha256').update(token).digest('hex');
function issue(userId) {
    const now = Date.now();
    for (const [key, session] of sessions)
        if (session.expires <= now)
            sessions.delete(key);
    const token = randomBytes(32).toString('hex');
    sessions.set(digest(token), { userId, expires: now + 8 * 60 * 60 * 1000 });
    return token;
}
async function authenticate(req, res, next) {
    const match = /^Bearer ([a-f0-9]{64})$/.exec(req.get('authorization') || '');
    if (!match)
        throw new HttpError(401, 'Faça login para continuar.');
    const key = digest(match[1]);
    const session = sessions.get(key);
    if (!session || session.expires <= Date.now()) {
        sessions.delete(key);
        throw new HttpError(401, 'Sessão expirada. Entre novamente.');
    }
    const { rows } = await pool.query('SELECT id,nome,email,perfil,ativo FROM usuarios WHERE id=$1 AND ativo=true', [session.userId]);
    if (!rows.length) {
        sessions.delete(key);
        throw new HttpError(401, 'Usuário inativo ou inexistente.');
    }
    req.user = rows[0];
    req.sessionKey = key;
    next();
}
function allow(...roles) { return (req, res, next) => { if (!roles.includes(req.user.perfil))
    throw new HttpError(403, 'Seu perfil não permite esta operação.'); next(); }; }
function revoke(req) { sessions.delete(req.sessionKey); }
function revokeUser(id) { for (const [key, s] of sessions)
    if (s.userId === id)
        sessions.delete(key); }
module.exports = { issue, authenticate, allow, revoke, revokeUser };
