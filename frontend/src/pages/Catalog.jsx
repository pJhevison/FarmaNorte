import { useState } from 'react';

import {
    useData,
    Heading,
    Refresh,
    Feedback,
    DataTable,
    Search,
    Field,
    FormPanel
} from '../components/Ui';

import { profiles } from '../api';
import Icon from '../components/Icon';

import MedicationFields, {
    parseConcentration,
    formatConcentration,
    presentations
} from '../components/MedicationFields';

import '../styles/catalog.css';

const status = row => (
    <span className={`tag ${row.ativo ? 'good' : 'muted'}`}>
        {row.ativo ? 'Ativo' : 'Inativo'}
    </span>
);

const configs = {
    medicamentos: {
        title: 'Medicamentos',
        subtitle: 'Cadastre e mantenha atualizado o catálogo farmacêutico.',
        singular: 'medicamento',

        fields: [
            ['nome', 'Nome do medicamento'],
            ['principio_ativo', 'Princípio ativo', 'text', false]
        ],

        columns: [
            ['nome', 'Medicamento'],
            ['principio_ativo', 'Princípio ativo'],
            ['concentracao', 'Concentração'],
            ['apresentacao', 'Apresentação']
        ]
    },

    unidades: {
        title: 'Unidades de saúde',
        subtitle: 'Gerencie os pontos de atendimento e distribuição.',
        singular: 'unidade',

        fields: [
            ['nome', 'Nome'],
            ['municipio', 'Município'],
            ['endereco', 'Endereço'],
            ['telefone', 'Telefone', 'text', false]
        ],

        columns: [
            ['nome', 'Unidade'],
            ['municipio', 'Município'],
            ['endereco', 'Endereço'],
            ['telefone', 'Telefone']
        ]
    },

    usuarios: {
        title: 'Usuários e acessos',
        subtitle: 'Gerencie as contas e os três perfis de acesso.',
        singular: 'usuário',

        fields: [
            ['nome', 'Nome'],
            ['email', 'E-mail', 'email'],
            ['perfil', 'Perfil', 'select'],
            ['senha', 'Senha', 'password']
        ],

        columns: [
            ['nome', 'Nome'],
            ['email', 'E-mail'],
            ['perfil', 'Perfil', row => profiles[row.perfil]]
        ]
    }
};

function normalizeSearch(value) {
    return String(value ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
}

export default function Catalog({ api, kind, role }) {
    const config = configs[kind];
    const path = `/${kind}`;

    const isMedication = kind === 'medicamentos';

    const canWrite =
        role === 'administrador' ||
        (role === 'gestor' && kind !== 'usuarios');

    const { data, loading, error, load } = useData(api, path);

    const [search, setSearch] = useState('');
    const [form, setForm] = useState(null);
    const [busy, setBusy] = useState(false);
    const [message, setMessage] = useState('');
    const [localError, setLocalError] = useState('');
    const [dirty, setDirty] = useState(false);

    const [components, setComponents] = useState([
        { value: '', unit: '' }
    ]);

    const [presentation, setPresentation] = useState('');
    const [originalMedication, setOriginalMedication] = useState(null);

    const rows = (data || []).filter(row =>
        config.columns.some(([key, , render]) =>
            normalizeSearch(
                key === 'perfil' && render
                    ? render(row)
                    : row[key]
            ).includes(normalizeSearch(search))
        ) ||
        normalizeSearch(
            row.ativo ? 'Ativo' : 'Inativo'
        ).includes(normalizeSearch(search))
    );

    function canDiscard() {
        return !dirty || window.confirm(
            'Existem alterações não salvas. Deseja descartá-las?'
        );
    }

    function edit(row) {
        if (busy || !canDiscard()) return;

        setLocalError('');
        setMessage('');
        setDirty(false);

        setForm(
            row
                ? { ...row, senha: '' }
                : { ativo: true, perfil: 'farmaceutico' }
        );

        if (isMedication) {
            setOriginalMedication(row || null);

            setComponents(
                parseConcentration(row?.concentracao)
            );

            setPresentation(
                presentations.includes(row?.apresentacao)
                    ? row.apresentacao
                    : ''
            );
        }
    }

    function closeForm() {
        if (busy || !canDiscard()) return;

        setForm(null);
        setDirty(false);
        setLocalError('');
    }

    function change(key, value) {
        if (busy) return;

        setDirty(true);

        setForm(current => ({
            ...current,
            [key]: value
        }));
    }

    async function save(event) {
        event.preventDefault();

        if (busy) return;

        setLocalError('');
        setMessage('');
        setBusy(true);

        try {
            const body = { ...form };

            if (isMedication) {
                body.concentracao =
                    formatConcentration(components);

                body.apresentacao = presentation;

                if (body.concentracao.length > 100) {
                    throw new Error(
                        'A concentração deve ter até 100 caracteres.'
                    );
                }

                if (!presentations.includes(presentation)) {
                    throw new Error(
                        'Selecione a apresentação farmacêutica.'
                    );
                }
            }

            await api(
                form.id
                    ? `${path}/${form.id}`
                    : path,
                {
                    method: form.id ? 'PUT' : 'POST',
                    body
                }
            );

            setForm(null);
            setDirty(false);

            setMessage(
                form.id
                    ? 'Cadastro atualizado com sucesso.'
                    : 'Cadastro realizado com sucesso.'
            );

            await load();

        } catch (e) {
            setLocalError(e.message);
        } finally {
            setBusy(false);
        }
    }

    async function remove(row) {
        if (busy) return;

        if (!window.confirm(
            `Deseja excluir "${row.nome}"? ` +
            'Registros com histórico não podem ser excluídos.'
        )) {
            return;
        }

        setBusy(true);
        setLocalError('');
        setMessage('');

        try {
            await api(`${path}/${row.id}`, {
                method: 'DELETE'
            });

            setMessage('Registro excluído com sucesso.');

            await load();

        } catch (e) {
            setLocalError(e.message);
        } finally {
            setBusy(false);
        }
    }

    return (
        <>
            <Heading
                title={config.title}
                subtitle={config.subtitle}
            >
                <Refresh onClick={load} />

                {canWrite && (
                    <button
                        className="primary"
                        disabled={busy}
                        onClick={() => edit(null)}
                    >
                        <Icon name="plus" />
                        Novo cadastro
                    </button>
                )}
            </Heading>

            <Feedback
                loading={loading}
                error={error || (!form ? localError : '')}
                success={message}
            />

            {form && (
                <FormPanel
                    title={`${form.id ? 'Editar' : 'Cadastrar'} ${config.singular}`}
                    onClose={closeForm}
                >
                    <form
                        onSubmit={save}
                        className="form-grid"
                        aria-busy={busy}
                    >
                        <p className="catalog-form-help">
                            Os campos obrigatórios devem ser preenchidos
                            antes de salvar o cadastro.
                        </p>

                        {config.fields.map(
                            ([name, label, type, required = true]) => (
                                <Field
                                    key={name}
                                    name={name}
                                    label={
                                        name === 'senha' && form.id
                                            ? 'Nova senha (opcional)'
                                            : required
                                                ? `${label} *`
                                                : `${label} (opcional)`
                                    }
                                    type={type}
                                    required={
                                        name === 'senha' && form.id
                                            ? false
                                            : required
                                    }
                                    maxLength={
                                        name === 'senha'
                                            ? 128
                                            : name === 'telefone'
                                                ? 20
                                                : name === 'endereco'
                                                    ? 255
                                                    : name === 'municipio'
                                                        ? 100
                                                        : 150
                                    }
                                    options={
                                        name === 'perfil'
                                            ? Object.entries(profiles)
                                                .map(([value, label]) => ({
                                                    value,
                                                    label
                                                }))
                                            : undefined
                                    }
                                    value={form[name]}
                                    onChange={change}
                                />
                            )
                        )}

                        {isMedication && (
                            <MedicationFields
                                components={components}
                                presentation={presentation}
                                originalConcentration={
                                    originalMedication?.concentracao
                                }
                                originalPresentation={
                                    originalMedication?.apresentacao
                                }
                                disabled={busy}
                                onComponentsChange={value => {
                                    setComponents(value);
                                    setDirty(true);
                                }}
                                onPresentationChange={value => {
                                    setPresentation(value);
                                    setDirty(true);
                                }}
                            />
                        )}

                        <Field
                            label="Situação"
                            name="ativo"
                            type="checkbox"
                            value={form.ativo}
                            onChange={change}
                        />

                        {localError && (
                            <div
                                role="alert"
                                className="notice error catalog-error"
                            >
                                {localError}
                            </div>
                        )}

                        <div className="form-actions">
                            <button
                                type="button"
                                className="secondary"
                                disabled={busy}
                                onClick={closeForm}
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                className="primary"
                                disabled={busy}
                            >
                                {busy
                                    ? 'Salvando...'
                                    : form.id
                                        ? 'Salvar alterações'
                                        : 'Salvar cadastro'}
                            </button>
                        </div>
                    </form>
                </FormPanel>
            )}

            <section className="panel">
                <div className="panel-heading">
                    <div>
                        <h2>Registros cadastrados</h2>

                        <p>
                            {rows.length} de {data?.length || 0} registro(s)
                        </p>
                    </div>

                    <div className="catalog-search">
                        <Search
                            value={search}
                            onChange={setSearch}
                            placeholder={`Buscar ${config.title.toLowerCase()}...`}
                        />

                        {search && (
                            <button
                                className="small"
                                onClick={() => setSearch('')}
                            >
                                Limpar
                            </button>
                        )}
                    </div>
                </div>

                <DataTable
                    columns={[
                        ...config.columns,
                        ['ativo', 'Situação', status]
                    ]}
                    rows={rows}
                    actions={
                        canWrite
                            ? row => (
                                <>
                                    <button
                                        className="small"
                                        disabled={busy}
                                        onClick={() => edit(row)}
                                    >
                                        Editar
                                    </button>

                                    <button
                                        className="small danger"
                                        disabled={busy || !!form}
                                        onClick={() => remove(row)}
                                    >
                                        Excluir
                                    </button>
                                </>
                            )
                            : null
                    }
                />
            </section>
        </>
    );
}