import { useCallback, useEffect, useState } from 'react';
import { request, profiles } from '../api';
import Icon from './Icon';
import ApiStatus from './ApiStatus';
import Dashboard from '../pages/Dashboard';
import Catalog from '../pages/Catalog';
import Operations from '../pages/Operations';
const nav = [['dashboard', 'Visão geral', 'dashboard'], ['medicamentos', 'Medicamentos', 'pill'], ['unidades', 'Unidades de saúde', 'hospital'], ['estoques', 'Estoque', 'box'], ['transferencias', 'Transferências', 'transfer'], ['dispensacoes', 'Dispensações', 'file'], ['movimentacoes', 'Histórico', 'history'], ['usuarios', 'Usuários', 'users']];
export default function Workspace({ session, onLogout }) {
    const role = session.usuario.perfil;
    const visible = nav.filter(([key]) => (key !== 'usuarios' || role === 'administrador') && (key !== 'dispensacoes' || role !== 'gestor'));
    const resolve = () => { const key = location.hash.slice(1); return visible.some(n => n[0] === key) ? key : 'dashboard'; };
    const [page, setPage] = useState(resolve), [open, setOpen] = useState(false);
    useEffect(() => { const change = () => { setPage(resolve()); setOpen(false); window.scrollTo(0, 0); }; window.addEventListener('hashchange', change); return () => window.removeEventListener('hashchange', change); }, [role]);
    const api = useCallback(async (path, opts = {}) => { try {
        return await request(path, { ...opts, token: session.token });
    }
    catch (e) {
        if (e.status === 401)
            onLogout();
        throw e;
    } }, [session.token, onLogout]);
    const current = visible.find(n => n[0] === page) || visible[0];
    async function logout() { try {
        await api('/auth/logout', { method: 'POST' });
    }
    catch { }
    finally {
        onLogout();
    } }
    return <div className="workspace"><aside className={`sidebar ${open ? 'open' : ''}`}><a className="brand" href="#dashboard"><span className="brand-mark"><Icon name="logo" size={24}/></span><span>FarmaNorte<small>GESTÃO FARMACÊUTICA</small></span></a><div className="nav-label">OPERAÇÃO</div><nav aria-label="Navegação principal">{visible.map(([key, label, icon]) => <a key={key} href={`#${key}`} className={page === key ? 'selected' : ''} aria-current={page === key ? 'page' : undefined}><Icon name={icon}/>{label}{page === key && <Icon name="chevron" size={15}/>}</a>)}</nav><div className="side-bottom"><div className="user"><span className="avatar">{session.usuario.nome.slice(0, 1).toUpperCase()}</span><div><strong>{session.usuario.nome}</strong><small>{profiles[role]}</small></div></div><button className="secondary logout" onClick={logout}><Icon name="logout"/> Sair do sistema</button></div></aside>{open && <button className="overlay" aria-label="Fechar menu" onClick={() => setOpen(false)}/>}<div className="main-area"><header className="topbar"><button className="icon-btn mobile-menu" aria-label="Abrir menu" onClick={() => setOpen(!open)}><Icon name="menu"/></button><div className="breadcrumb">Área de gestão <Icon name="chevron" size={14}/> <strong>{current[1]}</strong></div><ApiStatus /></header><main className="content" key={page}>{page === 'dashboard' ? <Dashboard api={api}/> : ['medicamentos', 'unidades', 'usuarios'].includes(page) ? <Catalog api={api} kind={page} role={role}/> : <Operations api={api} kind={page} role={role}/>}</main><footer className="workspace-footer">FarmaNorte · UFAM / ICET · Ambiente acadêmico</footer></div></div>;
}
