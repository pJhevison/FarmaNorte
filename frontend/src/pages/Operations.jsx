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

import { formatDate } from '../api';
import Icon from '../components/Icon';

const date = ['criado_em', 'Data / hora', r => formatDate(r.criado_em)];
const qty = ['quantidade', 'Quantidade'];
const med = ['medicamento', 'Medicamento'];
const unit = ['unidade', 'Unidade'];
const professional = ['profissional', 'Profissional'];

const reasons = {
    entrada: {
        fornecimento: 'Recebimento de fornecedor',
        ajuste_inventario: 'Ajuste de inventário'
    },
    saida: {
        vencimento: 'Vencimento',
        avaria: 'Avaria',
        perda: 'Perda',
        devolucao_fornecedor: 'Devolução ao fornecedor',
        recolhimento_analise: 'Recolhimento para análise',
        consumo_interno: 'Consumo interno',
        ajuste_inventario: 'Ajuste de inventário'
    }
};

const counterpartLabel = {
    fornecimento: 'Fornecedor / origem',
    vencimento: 'Destino responsável pelo descarte',
    avaria: 'Local de segregação / setor responsável',
    perda: 'Local da ocorrência',
    devolucao_fornecedor: 'Fornecedor destinatário',
    recolhimento_analise: 'Setor responsável pela análise',
    consumo_interno: 'Departamento destinatário'
};

const configs = {
    estoques: {
        title: 'Controle de estoque',
        subtitle: 'Acompanhe saldos por unidade e registre entradas e saídas.',
        columns: [
            unit,
            med,
            ['concentracao', 'Concentração'],
            qty,
            ['estoque_minimo', 'Mínimo'],
            ['status', 'Situação', r => (
                <span className={`tag ${r.quantidade <= r.estoque_minimo ? 'low' : 'good'}`}>
                    {r.quantidade <= r.estoque_minimo ? 'Atenção' : 'Adequado'}
                </span>
            )]
        ]
    },

    movimentacoes: {
        title: 'Histórico de movimentações',
        subtitle: 'Rastreabilidade de entradas, saídas e operações vinculadas.',
        columns: [
            date,
            unit,
            med,
            ['tipo', 'Tipo', r => (
                <span className={`tag ${r.tipo === 'entrada' ? 'good' : 'low'}`}>
                    {r.tipo === 'entrada' ? 'Entrada' : 'Saída'}
                </span>
            )],
            qty,
            professional,
            ['motivo', 'Motivo', r =>
                reasons[r.tipo]?.[r.motivo] ||
                (r.transferencia_id
                    ? 'Transferência'
                    : r.dispensacao_id
                        ? 'Dispensação'
                        : 'Não classificado')
            ],
            ['contraparte', 'Origem / destino / local', r =>
                r.motivo === 'ajuste_inventario'
                    ? 'Não se aplica'
                    : r.contraparte || '—'
            ],
            ['observacao', 'Observação / justificativa']
        ]
    },

    transferencias: {
        title: 'Transferências',
        subtitle: 'Distribua medicamentos entre unidades com controle de saldo.',
        columns: [
            date,
            ['origem', 'Origem'],
            ['destino', 'Destino'],
            med,
            qty,
            professional
        ]
    },

    dispensacoes: {
        title: 'Dispensações',
        subtitle: 'Registre entregas de medicamentos e anexe receitas fictícias.',
        columns: [
            date,
            ['paciente_nome', 'Paciente'],
            unit,
            med,
            qty,
            professional
        ]
    }
};

async function encode(file) {
    if (!file)
        throw new Error('Selecione uma receita.');

    if (file.size > 5 * 1024 * 1024)
        throw new Error('Arquivo deve ter até 5 MB.');

    if (!['application/pdf', 'image/png', 'image/jpeg'].includes(file.type))
        throw new Error('Formato permitido: PDF, PNG ou JPEG.');

    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve({
            tipo: file.type,
            base64: reader.result.split(',')[1]
        });

        reader.onerror = () =>
            reject(new Error('Não foi possível ler o arquivo.'));

        reader.readAsDataURL(file);
    });
}

export default function Operations({ api, kind, role }) {
    const config = configs[kind];

    const manager =
        role === 'administrador' || role === 'gestor';

    const canDisp =
        role === 'administrador' || role === 'farmaceutico';

    const { data, loading, error, load } = useData(api, `/${kind}`);

    const [search, setSearch] = useState('');
    const [form, setForm] = useState(null);
    const [catalogs, setCatalogs] = useState({
        units: [],
        meds: []
    });

    const [localError, setLocalError] = useState('');
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);
    const [file, setFile] = useState(null);

    const rows = (data || []).filter(r =>
        Object.values(r).some(v =>
            String(v ?? '')
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    );

    const change = (k, v) => setForm(f => ({
        ...f,
        [k]: v,

        ...(k === 'tipo'
            ? { motivo: '', contraparte: '' }
            : k === 'motivo'
                ? { contraparte: '' }
                : {})
    }));

    async function open(type, row) {
        setMessage('');
        setLocalError('');
        setFile(null);

        try {
            const [units, meds] = await Promise.all([
                api('/unidades'),
                api('/medicamentos')
            ]);

            setCatalogs({
                units: units.filter(r => r.ativo),
                meds: meds.filter(r => r.ativo)
            });

            setForm(type === 'minimo'
                ? {
                    type,
                    unidade_id: row.unidade_id,
                    medicamento_id: row.medicamento_id,
                    estoque_minimo: row.estoque_minimo
                }
                : {
                    type,
                    tipo: 'entrada',
                    quantidade: 1
                }
            );
        } catch (e) {
            setLocalError(e.message);
        }
    }

    async function save(e) {
        e.preventDefault();

        setBusy(true);
        setLocalError('');

        try {
            let path;
            let method = 'POST';
            let body = { ...form };

            delete body.type;

            if (form.type === 'minimo') {
                path = `/estoques/${form.unidade_id}/${form.medicamento_id}`;
                method = 'PUT';

            } else if (form.type === 'transferencia') {
                path = '/transferencias';

            } else if (form.type === 'dispensacao') {
                path = '/dispensacoes';
                body.receita = await encode(file);

            } else {
                path = '/movimentacoes';
            }

            await api(path, { method, body });

            setForm(null);
            setMessage('Operação registrada. Dados atualizados no PostgreSQL.');

            await load();

        } catch (e) {
            setLocalError(e.message);

        } finally {
            setBusy(false);
        }
    }

    async function download(row) {
        try {
            const blob = await api(
                `/dispensacoes/${row.id}/receita`,
                { blob: true }
            );

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');

            link.href = url;
            link.download = `receita-${row.id}.${row.receita_arquivo.split('.').pop()}`;

            document.body.append(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

        } catch (e) {
            setLocalError(e.message);
        }
    }

    const unitOptions = catalogs.units.map(u => ({
        value: u.id,
        label: `${u.nome} — ${u.municipio}`
    }));

    const medOptions = catalogs.meds.map(m => ({
        value: m.id,
        label: `${m.nome} ${m.concentracao}`
    }));

    const field = (
        name,
        label,
        options,
        type = 'text',
        required = true,
        min = 0
    ) => (
        <Field
            key={name}
            name={name}
            label={label}
            options={options}
            type={type}
            value={form[name]}
            onChange={change}
            required={required}
            min={min}
            maxLength={name === 'observacao' ? 500 : 150}
        />
    );

    const titles = {
        minimo: 'Definir estoque mínimo',
        movimento: 'Registrar movimentação',
        transferencia: 'Nova transferência',
        dispensacao: 'Nova dispensação'
    };

    return (
        <>
            <Heading
                title={config.title}
                subtitle={config.subtitle}
            >
                <Refresh onClick={load} />

                {(kind === 'estoques' || kind === 'movimentacoes') && manager && (
                    <button
                        className="primary"
                        onClick={() => open('movimento')}
                    >
                        <Icon name="plus" />
                        Movimentar estoque
                    </button>
                )}

                {kind === 'transferencias' && manager && (
                    <button
                        className="primary"
                        onClick={() => open('transferencia')}
                    >
                        <Icon name="plus" />
                        Nova transferência
                    </button>
                )}

                {kind === 'dispensacoes' && canDisp && (
                    <button
                        className="primary"
                        onClick={() => open('dispensacao')}
                    >
                        <Icon name="plus" />
                        Nova dispensação
                    </button>
                )}
            </Heading>

            <Feedback
                loading={loading}
                error={error || localError}
                success={message}
            />

            {form && (
                <FormPanel
                    title={titles[form.type]}
                    onClose={() => setForm(null)}
                >
                    <form className="form-grid" onSubmit={save}>

                        {form.type === 'minimo' ? (
                            field(
                                'estoque_minimo',
                                'Estoque mínimo',
                                null,
                                'number',
                                true,
                                0
                            )
                        ) : (
                            <>
                                {form.type === 'transferencia' ? (
                                    <>
                                        {field(
                                            'unidade_origem_id',
                                            'Unidade de origem',
                                            unitOptions
                                        )}

                                        {field(
                                            'unidade_destino_id',
                                            'Unidade de destino',
                                            unitOptions
                                        )}
                                    </>
                                ) : (
                                    field(
                                        'unidade_id',
                                        'Unidade de saúde',
                                        unitOptions
                                    )
                                )}

                                {field(
                                    'medicamento_id',
                                    'Medicamento',
                                    medOptions
                                )}

                                {field(
                                    'quantidade',
                                    'Quantidade',
                                    null,
                                    'number',
                                    true,
                                    1
                                )}

                                {form.type === 'movimento' && (
                                    <>
                                        {field('tipo', 'Tipo', [
                                            {
                                                value: 'entrada',
                                                label: 'Entrada'
                                            },
                                            {
                                                value: 'saida',
                                                label: 'Saída'
                                            }
                                        ])}

                                        {field(
                                            'motivo',
                                            'Motivo da movimentação',
                                            Object.entries(
                                                reasons[form.tipo]
                                            ).map(([value, label]) => ({
                                                value,
                                                label
                                            }))
                                        )}

                                        {form.motivo &&
                                            form.motivo !== 'ajuste_inventario' &&
                                            field(
                                                'contraparte',
                                                counterpartLabel[form.motivo]
                                            )
                                        }

                                        {field(
                                            'observacao',
                                            'Justificativa',
                                            null,
                                            'text',
                                            true
                                        )}
                                    </>
                                )}

                                {form.type === 'dispensacao' && (
                                    <>
                                        {field(
                                            'paciente_nome',
                                            'Nome do paciente (fictício)'
                                        )}

                                        <label>
                                            Receita (PDF, JPG ou PNG, até 5 MB)

                                            <input
                                                type="file"
                                                accept="application/pdf,image/png,image/jpeg"
                                                required
                                                onChange={e =>
                                                    setFile(e.target.files[0])
                                                }
                                            />
                                        </label>
                                    </>
                                )}
                            </>
                        )}

                        <div className="form-actions">
                            <button
                                type="button"
                                className="secondary"
                                onClick={() => setForm(null)}
                            >
                                Cancelar
                            </button>

                            <button
                                className="primary"
                                disabled={busy}
                            >
                                {busy
                                    ? 'Processando...'
                                    : 'Confirmar operação'}
                            </button>
                        </div>
                    </form>
                </FormPanel>
            )}

            <section className="panel">
                <div className="panel-heading">
                    <div>
                        <h2>
                            {kind === 'estoques'
                                ? 'Saldos por unidade'
                                : 'Registros'}
                        </h2>

                        <p>{rows.length} registro(s)</p>
                    </div>

                    <Search
                        value={search}
                        onChange={setSearch}
                    />
                </div>

                <DataTable
                    rows={rows}
                    columns={config.columns}
                    actions={
                        kind === 'estoques' && manager
                            ? r => (
                                <button
                                    className="small"
                                    onClick={() => open('minimo', r)}
                                >
                                    Editar mínimo
                                </button>
                            )
                            : kind === 'dispensacoes'
                                ? r => (
                                    <button
                                        className="small"
                                        onClick={() => download(r)}
                                    >
                                        Baixar receita
                                    </button>
                                )
                                : null
                    }
                />
            </section>

            {kind !== 'estoques' && (
                <p className="muted-note">
                    Histórico preservado para auditoria.
                    Operações não são editadas nem excluídas;
                    correções de saldo devem ser registradas
                    como novas movimentações.
                </p>
            )}
        </>
    );
}