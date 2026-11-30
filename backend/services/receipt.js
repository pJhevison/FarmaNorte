const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const { HttpError } = require('./validation');
const directory = path.join(__dirname, '..', 'uploads');
function decodeReceipt(receipt) {
    const extensions = { 'application/pdf': 'pdf', 'image/png': 'png', 'image/jpeg': 'jpg' };
    const ext = extensions[receipt?.tipo];
    if (!ext || typeof receipt.base64 !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(receipt.base64))
        throw new HttpError(400, 'Anexe uma receita PDF, PNG ou JPEG válida.');
    const data = Buffer.from(receipt.base64, 'base64');
    if (!data.length || data.length > 5 * 1024 * 1024)
        throw new HttpError(400, 'Receita deve ter até 5 MB.');
    const valid = ext === 'pdf' ? data.subarray(0, 5).toString() === '%PDF-' : ext === 'png' ? data.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])) : data[0] === 255 && data[1] === 216 && data[2] === 255;
    if (!valid)
        throw new HttpError(400, 'Conteúdo não corresponde ao formato informado.');
    return { data, ext };
}
async function save(receipt) { const { data, ext } = decodeReceipt(receipt); await fs.mkdir(directory, { recursive: true }); const name = `${randomUUID()}.${ext}`; await fs.writeFile(path.join(directory, name), data, { flag: 'wx' }); return name; }
function location(name) { if (!/^[a-f0-9-]{36}\.(pdf|png|jpg)$/.test(name))
    throw new HttpError(404, 'Receita não encontrada.'); return path.join(directory, name); }
async function remove(name) { await fs.unlink(location(name)).catch(() => { }); }
module.exports = { decodeReceipt, save, location, remove };
