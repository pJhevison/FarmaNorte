import { useState } from 'react';
import { request } from '../api';
import Icon from '../components/Icon';
import ApiStatus from '../components/ApiStatus';
import '../styles/login.css';

function PharmaceuticalVisual({ paused }) {
    return (
        <div className={`fn-visual ${paused ? 'fn-paused' : ''}`} aria-hidden="true">
            <svg viewBox="0 0 560 340" className="fn-art">
                <defs>
                    <linearGradient id="capsule-white" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ffffff" />
                        <stop offset="100%" stopColor="#9acfc1" />
                    </linearGradient>

                    <linearGradient id="capsule-green" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#65dfba" />
                        <stop offset="100%" stopColor="#087c68" />
                    </linearGradient>

                    <radialGradient id="capsule-glow">
                        <stop offset="0%" stopColor="#4ce1b6" stopOpacity=".24" />
                        <stop offset="100%" stopColor="#4ce1b6" stopOpacity="0" />
                    </radialGradient>
                </defs>

                <circle
                    cx="280"
                    cy="170"
                    r="160"
                    fill="url(#capsule-glow)"
                />

                <g className="fn-orbit">
                    <ellipse
                        cx="280"
                        cy="170"
                        rx="224"
                        ry="95"
                        transform="rotate(-25 280 170)"
                    />

                    <ellipse
                        cx="280"
                        cy="170"
                        rx="224"
                        ry="95"
                        transform="rotate(25 280 170)"
                    />

                    <circle
                        cx="280"
                        cy="170"
                        r="130"
                        strokeDasharray="4 12"
                    />
                </g>

                <g className="fn-molecule fn-molecule-one">
                    <path d="M80 90 L120 55 L165 80 L165 128 L120 150 L80 125 Z" />
                    <path d="M165 80 L205 56" />

                    <circle cx="80" cy="90" r="5" />
                    <circle cx="120" cy="55" r="5" />
                    <circle cx="165" cy="80" r="5" />
                    <circle cx="165" cy="128" r="5" />
                    <circle cx="120" cy="150" r="5" />
                    <circle cx="80" cy="125" r="5" />
                    <circle cx="205" cy="56" r="5" />
                </g>

                <g className="fn-molecule fn-molecule-two">
                    <path d="M410 195 L450 170 L490 195 L490 240 L450 265 L410 240 Z" />
                    <path d="M450 265 L450 300" />

                    <circle cx="410" cy="195" r="5" />
                    <circle cx="450" cy="170" r="5" />
                    <circle cx="490" cy="195" r="5" />
                    <circle cx="490" cy="240" r="5" />
                    <circle cx="450" cy="265" r="5" />
                    <circle cx="410" cy="240" r="5" />
                    <circle cx="450" cy="300" r="5" />
                </g>

                <g className="fn-capsule">
                    <g transform="translate(280 170) rotate(-35)">
                        <rect
                            x="-115"
                            y="-43"
                            width="230"
                            height="86"
                            rx="43"
                            fill="url(#capsule-white)"
                        />

                        <path
                            d="M0 -43 H72 A43 43 0 0 1 72 43 H0 Z"
                            fill="url(#capsule-green)"
                        />

                        <path
                            d="M-82 -27 H-25"
                            stroke="#ffffff"
                            strokeWidth="7"
                            strokeLinecap="round"
                            opacity=".8"
                        />

                        <path
                            d="M20 -27 H65"
                            stroke="#ffffff"
                            strokeWidth="5"
                            strokeLinecap="round"
                            opacity=".35"
                        />

                        <path
                            d="M0 -43 V43"
                            stroke="#ffffff"
                            strokeOpacity=".3"
                            strokeWidth="2"
                        />
                    </g>
                </g>

                <g className="fn-particle fn-particle-one">
                    <circle cx="65" cy="205" r="5" />
                    <circle cx="65" cy="205" r="11" fill="none" stroke="#8fe6cd" />
                </g>

                <g className="fn-particle fn-particle-two">
                    <circle cx="470" cy="100" r="5" />
                    <circle cx="470" cy="100" r="11" fill="none" stroke="#8fe6cd" />
                </g>

                <g className="fn-particle fn-particle-three">
                    <circle cx="230" cy="292" r="4" />
                    <circle cx="360" cy="48" r="4" />
                </g>

                <g className="fn-cross">
                    <path d="M475 45 V65 M465 55 H485" />
                    <path d="M105 275 V295 M95 285 H115" />
                </g>
            </svg>
        </div>
    );
}

export default function Login({ onLogin }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [show, setShow] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [paused, setPaused] = useState(false);

    async function submit(event) {
        event.preventDefault();

        if (busy) return;

        setError('');
        setBusy(true);

        try {
            const data = await request('/auth/login', {
                method: 'POST',
                body: {
                    email: email.trim(),
                    senha
                }
            });

            onLogin(data);
        } catch (e) {
            setError(
                e.message === 'Failed to fetch'
                    ? 'Não foi possível conectar ao sistema. Tente novamente.'
                    : e.message
            );
        } finally {
            setBusy(false);
        }
    }

    return (
        <main className="login-layout login-redesign">
            <section className="login-brand">
                <a className="brand brand-light" href="#login">
                    <span className="brand-mark">
                        <Icon name="logo" size={26} />
                    </span>

                    <span>
                        FarmaNorte
                        <small>GESTÃO FARMACÊUTICA</small>
                    </span>
                </a>

                <div className="login-copy">
                    <span className="eyebrow light fn-eyebrow">
                        TECNOLOGIA • SAÚDE • LOGÍSTICA
                    </span>

                    <h1>
                        Sistema de Gestão
                        <span>Farmacêutica.</span>
                    </h1>

                    <p>
                        Controle, rastreabilidade e distribuição de
                        medicamentos em uma única plataforma.
                    </p>

                    <PharmaceuticalVisual paused={paused} />

                    <div className="fn-features">
                        <span>
                            <Icon name="box" size={17} />
                            Estoque
                        </span>

                        <span>
                            <Icon name="transfer" size={17} />
                            Distribuição
                        </span>

                        <span>
                            <Icon name="history" size={17} />
                            Rastreabilidade
                        </span>
                    </div>
                </div>

                <footer className="fn-footer">
                    <div>
                        Projeto acadêmico • UFAM / ICET
                        <br />
                        Dados fictícios para demonstração.
                    </div>

                    <button
                        type="button"
                        className="fn-motion-button"
                        onClick={() => setPaused(value => !value)}
                    >
                        {paused ? 'Retomar animação' : 'Pausar animação'}
                    </button>
                </footer>
            </section>

            <section className="login-panel">
                <div className="login-content">
                    <span className="fn-access-label">
                        <Icon name="lock" size={15} />
                        ACESSO PROFISSIONAL
                    </span>

                    <h2>Bem-vindo ao FarmaNorte</h2>

                    <p>
                        Acesse sua conta para gerenciar suas operações.
                    </p>

                    <form
                        onSubmit={submit}
                        className="form-stack"
                        aria-busy={busy}
                    >
                        <label htmlFor="login-email">
                            E-mail

                            <input
                                id="login-email"
                                name="email"
                                type="email"
                                autoComplete="username"
                                required
                                maxLength={150}
                                placeholder="seu@email.com"
                                value={email}
                                disabled={busy}
                                onChange={e => setEmail(e.target.value)}
                            />
                        </label>

                        <label htmlFor="login-password">
                            Senha

                            <div className="password-input">
                                <input
                                    id="login-password"
                                    name="senha"
                                    type={show ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    required
                                    maxLength={128}
                                    placeholder="Digite sua senha"
                                    value={senha}
                                    disabled={busy}
                                    onChange={e => setSenha(e.target.value)}
                                />

                                <button
                                    type="button"
                                    className="icon-btn"
                                    onClick={() => setShow(value => !value)}
                                    aria-label={show ? 'Ocultar senha' : 'Mostrar senha'}
                                    title={show ? 'Ocultar senha' : 'Mostrar senha'}
                                >
                                    <Icon name="eye" />
                                </button>
                            </div>
                        </label>

                        {error && (
                            <div role="alert" className="notice error">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            className="primary large fn-login-button"
                            disabled={busy}
                        >
                            {busy ? 'Entrando...' : 'Entrar no sistema'}

                            <Icon name="arrow" />
                        </button>
                    </form>

                    <div className="fn-login-status">
                        <ApiStatus />

                        <span>Ambiente acadêmico</span>
                    </div>

                    <div className="fn-login-help">
                        <details>
                            <summary>Precisa de ajuda para acessar?</summary>

                            <p>
                                Utilize o e-mail e a senha fornecidos pelo
                                administrador do sistema. Caso não possua
                                acesso ou tenha esquecido sua senha,
                                procure o administrador responsável.
                            </p>
                        </details>
                    </div>

                    <p className="login-note">
                        <Icon name="lock" size={15} />
                        Acesso exclusivo para profissionais autorizados.
                    </p>
                </div>
            </section>
        </main>
    );
}