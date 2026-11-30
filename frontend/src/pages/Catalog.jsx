import { useState } from 'react';
import { useData, Heading, Refresh, Feedback, DataTable, Search, Field, FormPanel } from '../components/Ui';
import { profiles } from '../api';
import Icon from '../components/Icon';
const status = r => <span className={`tag ${r.ativo ? 'good' : 'muted'}`}>{r.ativo ? 'Ativo' : 'Inativo'}</span>;
const configs = { medicamentos: { title: 'Medicamentos', subtitle: 'Cadastre e mantenha atualizado o catálogo farmacêutico.', singular: 'medicamento', fields: [['nome', 'Nome'], ['principio_ativo', 'Princípio ativo', 'text', false], ['concentracao', 'Concentração'], ['apresentacao', 'Apresentação']], columns: [['nome', 'Medicamento'], ['principio_ativo', 'Princípio ativo'], ['concentracao', 'Concentração'], ['apresentacao', 'Apresentação']] }, unidades: { title: 'Unidades de saúde', subtitle: 'Gerencie os pontos de atendimento e distribuição.', singular: 'unidade', fields: [['nome', 'Nome'], ['municipio', 'Município'], ['endereco', 'Endereço'], ['telefone', 'Telefone', 'text', false]], columns: [['nome', 'Unidade'], ['municipio', 'Município'], ['endereco', 'Endereço'], ['telefone', 'Telefone']] }, usuarios: { title: 'Usuários e acessos', subtitle: 'Gerencie as contas e os três perfis de acesso.', singular: 'usuário', fields: [['nome', 'Nome'], ['email', 'E-mail', 'email'], ['perfil', 'Perfil', 'select'], ['senha', 'Senha', 'password']], columns: [['nome', 'Nome'], ['email', 'E-mail'], ['perfil', 'Perfil', r => profiles[r.perfil]]] } };
export default function Catalog({ api, kind, role }) { const config = configs[kind], path = `/${kind}`, canWrite = role === 'administrador' || role === 'gestor' && kind !== 'usuarios'; const { data, loading, error, load } = useData(api, path); const [search, setSearch] = useState(''), [form, setForm] = useState(null), [busy, setBusy] = useState(false), [message, setMessage] = useState(''), [localError, setLocalError] = useState(''); const rows = (data || []).filter(r => Object.values(r).some(v => String(v ?? '').toLowerCase().includes(search.toLowerCase()))); function edit(row) { setLocalError(''); setMessage(''); setForm(row ? { ...row, senha: '' } : { ativo: true, perfil: 'farmaceutico' }); } async function save(e) { e.preventDefault(); setBusy(true); setLocalError(''); try {
    await api(form.id ? `${path}/${form.id}` : path, { method: form.id ? 'PUT' : 'POST', body: form });
    setForm(null);
    setMessage('Registro salvo com sucesso.');
    await load();
}
catch (e) {
    setLocalError(e.message);
}
finally {
    setBusy(false);
} } async function remove(row) { if (!window.confirm(`Excluir ${row.nome}? Registros com histórico não podem ser excluídos.`))
    return; setBusy(true); setLocalError(''); setMessage(''); try {
    await api(`${path}/${row.id}`, { method: 'DELETE' });
    setMessage('Registro excluído.');
    await load();
}
catch (e) {
    setLocalError(e.message);
}
finally {
    setBusy(false);
} } return <><Heading title={config.title} subtitle={config.subtitle}><Refresh onClick={load}/>{canWrite && <button className="primary" onClick={() => edit(null)}><Icon name="plus"/> Novo cadastro</button>}</Heading><Feedback loading={loading} error={error || localError} success={message}/>{form && <FormPanel title={`${form.id ? 'Editar' : 'Cadastrar'} ${config.singular}`} onClose={() => setForm(null)}><form onSubmit={save} className="form-grid">{config.fields.map(([name, label, type, required = true]) => <Field key={name} name={name} label={name === 'senha' && form.id ? 'Nova senha (opcional)' : label} type={type} required={name === 'senha' && form.id ? false : required} maxLength={name === 'senha' ? 128 : name === 'telefone' ? 20 : name === 'endereco' ? 255 : ['municipio', 'concentracao', 'apresentacao'].includes(name) ? 100 : 150} options={name === 'perfil' ? Object.entries(profiles).map(([value, label]) => ({ value, label })) : undefined} value={form[name]} onChange={(k, v) => setForm(f => ({ ...f, [k]: v }))}/>)}<Field label="Situação" name="ativo" type="checkbox" value={form.ativo} onChange={(k, v) => setForm(f => ({ ...f, [k]: v }))}/><div className="form-actions"><button type="button" className="secondary" onClick={() => setForm(null)}>Cancelar</button><button className="primary" disabled={busy}>{busy ? 'Salvando...' : 'Salvar cadastro'}</button></div></form></FormPanel>}<section className="panel"><div className="panel-heading"><div><h2>Registros cadastrados</h2><p>{rows.length} registro(s)</p></div><Search value={search} onChange={setSearch}/></div><DataTable columns={[...config.columns, ['ativo', 'Situação', status]]} rows={rows} actions={canWrite ? r => <><button className="small" disabled={busy} onClick={() => edit(r)}>Editar</button><button className="small danger" disabled={busy} onClick={() => remove(r)}>Excluir</button></> : null}/></section></>; }
