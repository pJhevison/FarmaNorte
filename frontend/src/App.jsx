import { useCallback, useEffect, useState } from 'react';
import Login from './pages/Login';
import Workspace from './components/Workspace';
import { request } from './api';
export default function App() { const [session, setSession] = useState(null), [checking, setChecking] = useState(true); const logout = useCallback(() => { sessionStorage.removeItem('farmanorte.token'); setSession(null); location.hash = 'login'; }, []); useEffect(() => { let live = true; const token = sessionStorage.getItem('farmanorte.token'); if (!token) {
    setChecking(false);
    return;
} request('/auth/me', { token }).then(usuario => { if (live)
    setSession({ token, usuario }); }).catch(() => { if (live)
    logout(); }).finally(() => { if (live)
    setChecking(false); }); return () => { live = false; }; }, [logout]); function login(data) { sessionStorage.setItem('farmanorte.token', data.token); setSession(data); location.hash = 'dashboard'; } if (checking)
    return <main className="boot">Carregando FarmaNorte...</main>; return session ? <Workspace session={session} onLogout={logout}/> : <Login onLogin={login}/>; }
