import { useState } from 'react';
import { request } from '../api';
import Icon from '../components/Icon';
import ApiStatus from '../components/ApiStatus';
export default function Login({ onLogin }) {
    const [email, setEmail] = useState(''), [senha, setSenha] = useState(''), [show, setShow] = useState(false), [busy, setBusy] = useState(false), [error, setError] = useState('');
    async function submit(event) { event.preventDefault(); setError(''); setBusy(true); try {
        onLogin(await request('/auth/login', { method: 'POST', body: { email, senha } }));
    }
    catch (e) {
        setError(e.message === 'Failed to fetch' ? 'Servidor indisponível. Confira os terminais.' : e.message);
    }
    finally {
        setBusy(false);
    } }
    return <main className="login-layout"><section className="login-brand"><a className="brand brand-light" href="#login"><span className="brand-mark"><Icon name="logo" size={26}/></span><span>FarmaNorte<small>GESTÃO FARMACÊUTICA</small></span></a><div className="login-copy"><span className="eyebrow light">LOGÍSTICA • SAÚDE • AMAZONAS</span><h1>Medicamentos certos.<br />Gestão que conecta.</h1><p>Controle de estoque e distribuição de medicamentos em uma única plataforma.</p><img src="/pharmacy.svg" alt="Ilustração de prateleira farmacêutica organizada com embalagens genéricas"/></div><footer>Projeto acadêmico • UFAM / ICET <br />Dados exclusivamente fictícios para demonstração.</footer></section><section className="login-panel"><div className="login-content"><span className="eyebrow">AMBIENTE PROFISSIONAL</span><h2>Bem-vindo ao FarmaNorte</h2><p>Acesse sua conta para acompanhar a operação.</p><form onSubmit={submit} className="form-stack"><label>E-mail<input type="email" autoComplete="username" required maxLength={150} placeholder="seu@email.com" value={email} onChange={e => setEmail(e.target.value)}/></label><label>Senha<div className="password-input"><input type={show ? 'text' : 'password'} autoComplete="current-password" required maxLength={128} placeholder="Digite sua senha" value={senha} onChange={e => setSenha(e.target.value)}/><button type="button" className="icon-btn" onClick={() => setShow(!show)} aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}><Icon name="eye"/></button></div></label>{error && <div role="alert" className="notice error">{error}</div>}<button className="primary large" disabled={busy}>{busy ? 'Entrando...' : 'Entrar no sistema'}<Icon name="arrow"/></button></form><ApiStatus /><p className="login-note"><Icon name="lock" size={15}/> Acesso exclusivo para profissionais autorizados.</p></div></section></main>;
}
