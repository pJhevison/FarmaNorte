export const units = [
    ['mg', 'mg — Miligrama'],
    ['g', 'g — Grama'],
    ['mcg', 'mcg — Micrograma'],
    ['mg/mL', 'mg/mL — Miligrama por mililitro'],
    ['mg/5 mL', 'mg/5 mL'],
    ['mg/10 mL', 'mg/10 mL'],
    ['mg/g', 'mg/g — Miligrama por grama'],
    ['g/L', 'g/L — Grama por litro'],
    ['mcg/mL', 'mcg/mL — Micrograma por mililitro'],
    ['mcg/h', 'mcg/h — Micrograma por hora'],
    ['UI', 'UI — Unidade internacional'],
    ['UI/mL', 'UI/mL'],
    ['UI/g', 'UI/g'],
    ['mEq', 'mEq — Miliequivalente'],
    ['mEq/mL', 'mEq/mL'],
    ['mmol', 'mmol — Milimol'],
    ['mmol/mL', 'mmol/mL'],
    ['%', '% — Percentual']
];

export const presentations = [
    'Comprimido',
    'Comprimido revestido',
    'Comprimido efervescente',
    'Comprimido dispersível',
    'Cápsula',
    'Drágea',
    'Solução oral',
    'Suspensão oral',
    'Solução injetável',
    'Suspensão injetável',
    'Solução tópica',
    'Solução oftálmica',
    'Solução nasal',
    'Xarope',
    'Gotas',
    'Ampola',
    'Frasco',
    'Frasco-ampola',
    'Pomada',
    'Creme',
    'Gel',
    'Loção',
    'Spray',
    'Aerossol',
    'Supositório',
    'Óvulo',
    'Adesivo transdérmico',
    'Pó',
    'Pó para solução oral',
    'Pó para suspensão oral',
    'Pó para solução injetável',
    'Granulado',
    'Sachê'
];

export function parseConcentration(value) {
    if (!value) {
        return [{ value: '', unit: '' }];
    }

    const components = value.split('+').map(component => {
        const match = component.trim().match(
            /^(\d+(?:[.,]\d+)?)\s*(.+)$/
        );

        if (!match || !units.some(([unit]) => unit === match[2])) {
            return null;
        }

        return {
            value: match[1].replace('.', ','),
            unit: match[2]
        };
    });

    if (components.some(component => component === null)) {
        return [{ value: '', unit: '' }];
    }

    return components;
}

export function formatConcentration(components) {
    return components.map(component => {
        const value = component.value.trim();

        if (
            !/^\d{1,9}(?:[.,]\d{1,6})?$/.test(value) ||
            !/[1-9]/.test(value) ||
            !units.some(([unit]) => unit === component.unit)
        ) {
            throw new Error(
                'Informe uma concentração positiva e selecione sua unidade.'
            );
        }

        const number = value.replace('.', ',');

        return component.unit === '%'
            ? `${number}%`
            : `${number} ${component.unit}`;
    }).join(' + ');
}

export default function MedicationFields({
    components,
    presentation,
    onComponentsChange,
    onPresentationChange,
    originalConcentration,
    originalPresentation,
    disabled
}) {
    function change(index, key, value) {
        onComponentsChange(
            components.map((component, i) =>
                i === index
                    ? { ...component, [key]: value }
                    : component
            )
        );
    }

    function addComponent() {
        onComponentsChange([
            ...components,
            { value: '', unit: '' }
        ]);
    }

    function removeComponent(index) {
        onComponentsChange(
            components.filter((_, i) => i !== index)
        );
    }

    let preview = '';

    try {
        preview = formatConcentration(components);
    } catch {}

    const legacyConcentration =
        originalConcentration &&
        !parseConcentration(originalConcentration)[0].unit;

    const legacyPresentation =
        originalPresentation &&
        !presentations.includes(originalPresentation);

    return (
        <>
            <fieldset
                className="medication-fields"
                disabled={disabled}
            >
                <legend>Concentração do medicamento</legend>

                <p className="field-help">
                    Informe o valor e selecione a unidade
                    conforme a embalagem do medicamento.
                </p>

                {legacyConcentration && (
                    <p className="notice">
                        Concentração anterior: {originalConcentration}.
                        Revise o registro original e selecione
                        o formato correto antes de salvar.
                    </p>
                )}

                {components.map((component, index) => (
                    <div className="concentration-row" key={index}>
                        <label>
                            Valor {components.length > 1 ? index + 1 : ''}

                            <input
                                type="text"
                                inputMode="decimal"
                                placeholder="Ex.: 500"
                                maxLength={16}
                                required
                                pattern="[0-9]{1,9}([.,][0-9]{1,6})?"
                                title="Informe um número positivo, como 500 ou 0,9"
                                value={component.value}
                                onChange={e =>
                                    change(index, 'value', e.target.value)
                                }
                            />
                        </label>

                        <label>
                            Unidade de medida

                            <select
                                required
                                value={component.unit}
                                onChange={e =>
                                    change(index, 'unit', e.target.value)
                                }
                            >
                                <option value="">
                                    Selecione a unidade...
                                </option>

                                {units.map(([value, label]) => (
                                    <option key={value} value={value}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </label>

                        {components.length > 1 && (
                            <button
                                type="button"
                                className="small danger"
                                onClick={() => removeComponent(index)}
                                aria-label={`Remover concentração ${index + 1}`}
                            >
                                Remover
                            </button>
                        )}
                    </div>
                ))}

                <button
                    type="button"
                    className="secondary"
                    onClick={addComponent}
                    disabled={components.length >= 5 || disabled}
                >
                    + Adicionar outra concentração
                </button>

                {preview && (
                    <p className="concentration-preview" role="status">
                        Concentração informada: <strong>{preview}</strong>
                    </p>
                )}
            </fieldset>

            <label>
                Apresentação farmacêutica

                <select
                    required
                    value={presentation || ''}
                    disabled={disabled}
                    onChange={e =>
                        onPresentationChange(e.target.value)
                    }
                >
                    <option value="">
                        Selecione a apresentação...
                    </option>

                    {presentations.map(value => (
                        <option key={value} value={value}>
                            {value}
                        </option>
                    ))}
                </select>

                {legacyPresentation && (
                    <small>
                        Apresentação anterior: {originalPresentation}.
                        Selecione a opção correspondente.
                    </small>
                )}
            </label>
        </>
    );
}