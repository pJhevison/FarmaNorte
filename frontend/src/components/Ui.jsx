import { useState, useEffect, useCallback, useRef } from 'react';
import Icon from './Icon';
export function useData(api, path) { const [data, setData] = useState(null), [loading, setLoading] = useState(true), [error, setError] = useState(''); const version = useRef(0); const load = useCallback(async () => { const id = ++version.current; setLoading(true); setError(''); try {
    const value = await api(path);
    if (id === version.current)
        setData(value);
}
catch (e) {
    if (id === version.current)
        setError(e.message);
}
finally {
    if (id === version.current)
        setLoading(false);
} }, [api, path]); useEffect(() => { load(); return () => { version.current++; }; }, [load]); return { data, loading, error, load }; }
export function Heading({ title, subtitle, children }) { return <div className="page-heading"><div><span className="eyebrow">FARMANORTE / OPERAÇÃO</span><h1>{title}</h1><p>{subtitle}</p></div><div className="heading-actions">{children}</div></div>; }
export function Refresh({ onClick }) { return <button className="secondary" onClick={onClick}><Icon name="refresh" size={17}/> Atualizar</button>; }
export function Feedback({ loading, error, success }) { return <>{loading && <p role="status" className="notice">Carregando dados...</p>}{error && <p role="alert" className="notice error">{error}</p>}{success && <p role="status" className="notice success">{success}</p>}</>; }
export function DataTable({ columns, rows, actions }) { return <div className="table-wrap"><table><thead><tr>{columns.map(([key, label]) => <th key={key} scope="col">{label}</th>)}{actions && <th scope="col">Ações</th>}</tr></thead><tbody>{rows.length ? rows.map((r, i) => <tr key={r.id ?? `${r.unidade_id}-${r.medicamento_id}-${i}`}>{columns.map(([key, label, render]) => <td key={key}>{render ? render(r) : r[key] ?? '—'}</td>)}{actions && <td><div className="row-actions">{actions(r)}</div></td>}</tr>) : <tr><td colSpan={columns.length + (actions ? 1 : 0)} className="empty">Nenhum registro encontrado.</td></tr>}</tbody></table></div>; }
export function Search({ value, onChange, placeholder = 'Buscar registros...' }) { return <label className="search"><Icon name="search" size={18}/><input aria-label="Pesquisar" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}/></label>; }
export function Field({ label, name, value, onChange, type = 'text', required = true, maxLength = 150, options, min = 0, placeholder }) { return <label>{label}{options ? <select name={name} value={value ?? ''} required={required} onChange={e => onChange(name, e.target.value)}><option value="">Selecione...</option>{options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</select> : type === 'checkbox' ? <span className="checkbox"><input type="checkbox" checked={!!value} onChange={e => onChange(name, e.target.checked)}/> Registro ativo</span> : <input name={name} type={type} value={value ?? ''} required={required} onChange={e => onChange(name, e.target.value)} maxLength={maxLength} min={type === 'number' ? min : undefined} step={type === 'number' ? 1 : undefined} placeholder={placeholder}/>}</label>; }
export function FormPanel({ title, onClose, children }) { const ref = useRef(null); useEffect(() => { ref.current?.focus(); }, []); return <section className="panel form-panel" ref={ref} tabIndex={-1}><div className="panel-heading"><h2>{title}</h2><button className="icon-btn" onClick={onClose} aria-label="Fechar formulário"><Icon name="close"/></button></div>{children}</section>; }
