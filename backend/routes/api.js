const express = require('express');
const { pool } = require('../config/db');
const auth = require('../controllers/auth');
const users = require('../controllers/users');
const catalog = require('../controllers/catalog');
const ops = require('../controllers/operations');
const { authenticate, allow } = require('../middlewares/auth');
const router = express.Router(), manager = allow('administrador', 'gestor'), admin = allow('administrador'), pharmacist = allow('administrador', 'farmaceutico');
router.get('/health', async (req, res) => { try {
    await pool.query('SELECT 1');
    res.json({ sistema: 'FarmaNorte', status: 'online', banco: 'online' });
}
catch {
    res.status(503).json({ sistema: 'FarmaNorte', status: 'online', banco: 'offline', erro: 'PostgreSQL indisponível.' });
} });
router.post('/auth/login', auth.login);
router.use(authenticate);
router.get('/auth/me', auth.me);
router.post('/auth/logout', auth.logout);
router.get('/dashboard', ops.dashboard);
function crud(path, controller, read, write) { router.get(path, read, controller.list); router.get(path + '/:id', read, controller.get); router.post(path, write, controller.create); router.put(path + '/:id', write, controller.update); router.delete(path + '/:id', write, controller.remove); }
const all = allow('administrador', 'gestor', 'farmaceutico');
crud('/medicamentos', catalog('medicamentos'), all, manager);
crud('/unidades', catalog('unidades_saude'), all, manager);
crud('/usuarios', users, admin, admin);
router.get('/estoques', ops.list('estoques'));
router.put('/estoques/:unidade/:medicamento', manager, ops.threshold);
router.get('/movimentacoes', ops.list('movimentacoes'));
router.post('/movimentacoes', manager, ops.move);
router.get('/transferencias', ops.list('transferencias'));
router.post('/transferencias', manager, ops.transfer);
router.get('/dispensacoes', pharmacist, ops.list('dispensacoes'));
router.post('/dispensacoes', pharmacist, ops.dispense);
router.get('/dispensacoes/:id/receita', pharmacist, ops.download);
module.exports = router;
