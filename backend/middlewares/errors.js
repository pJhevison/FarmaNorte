function errors(err, req, res, next) {
    if (res.headersSent)
        return next(err);
    const codes = { '23505': [409, 'Registro duplicado.'], '23503': [409, 'Registro relacionado a outros dados ou inexistente.'], '23514': [400, 'Regra de integridade violada.'], '22003': [400, 'Valor numérico fora do limite.'], '22P02': [400, 'Valor inválido.'] };
    const mapped = codes[err.code];
    const status = mapped?.[0] || err.status || 500;
    if (status >= 500)
        console.error(err.message);
    const message = mapped?.[1] || (status >= 500 ? 'Falha interna. Verifique o servidor e o PostgreSQL.' : status === 413 ? 'Arquivo ou requisição excede o limite.' : status === 400 && err.type === 'entity.parse.failed' ? 'JSON inválido.' : err.message);
    res.status(status).json({ erro: message });
}
module.exports = errors;
