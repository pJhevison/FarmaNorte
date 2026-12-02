import { useEffect, useState } from 'react';
import { request } from '../api';

export default function ApiStatus() {
    const [status, setStatus] = useState('Verificando conexão...');
    const [ok, setOk] = useState(false);

    useEffect(() => {
        const controller = new AbortController();
        let live = true;
        let checking = false;

        async function check() {
            if (checking) return;

            checking = true;

            try {
                await request('/health', {
                    signal: controller.signal
                });

                if (live) {
                    setOk(true);
                    setStatus('Sistema online');
                }
            } catch (err) {
                if (live && err.name !== 'AbortError') {
                    setOk(false);
                    setStatus('Sistema indisponível');
                }
            } finally {
                checking = false;
            }
        }

        check();

        const timer = setInterval(check, 15000);

        return () => {
            live = false;
            clearInterval(timer);
            controller.abort();
        };
    }, []);

    return (
        <span
            role="status"
            className={`connection ${ok ? 'connected' : ''}`}
        >
            <i aria-hidden="true" />
            {status}
        </span>
    );
}