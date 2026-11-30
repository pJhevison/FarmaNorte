import { useEffect, useState } from 'react';
import { request } from '../api';
export default function ApiStatus() { const [status, setStatus] = useState('Verificando API...'); const [ok, setOk] = useState(false); useEffect(() => { const controller = new AbortController(); let live = true; async function check() { try {
    await request('/health', { signal: controller.signal });
    if (live) {
        setOk(true);
        setStatus('API e banco conectados');
    }
}
catch (err) {
    if (live && err.name !== 'AbortError') {
        setOk(false);
        setStatus('API ou banco indisponível');
    }
} } check(); const timer = setInterval(check, 15000); return () => { live = false; clearInterval(timer); controller.abort(); }; }, []); return <span role="status" className={`connection ${ok ? 'connected' : ''}`}><i />{status}</span>; }
