const { text, HttpError } = require('./validation');

const units = [
    'mg',
    'g',
    'mcg',
    'mg/mL',
    'mg/5 mL',
    'mg/10 mL',
    'mg/g',
    'g/L',
    'mcg/mL',
    'mcg/h',
    'UI',
    'UI/mL',
    'UI/g',
    'mEq',
    'mEq/mL',
    'mmol',
    'mmol/mL',
    '%'
];

const presentations = [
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

function normalizeValue(value) {
    if (!/^\d{1,9}(?:[.,]\d{1,6})?$/.test(value)) {
        throw new HttpError(
            400,
            'Concentração: informe um valor numérico válido.'
        );
    }

    const [whole, fraction = ''] = value
        .replace(',', '.')
        .split('.');

    const integer = whole.replace(/^0+(?=\d)/, '');
    const decimal = fraction.replace(/0+$/, '');

    if (!/[1-9]/.test(integer + decimal)) {
        throw new HttpError(
            400,
            'A concentração deve ser maior que zero.'
        );
    }

    return decimal
        ? `${integer},${decimal}`
        : integer;
}

function normalizeConcentration(value) {
    const concentration = text(
        value,
        'Concentração',
        100
    );

    const components = concentration.split('+');

    const normalized = components.map(component => {
        const match = component.trim().match(
            /^(\d+(?:[.,]\d+)?)\s*(.+)$/
        );

        if (!match || !units.includes(match[2])) {
            throw new HttpError(
                400,
                'Concentração inválida. Informe um valor e uma unidade permitida.'
            );
        }

        const number = normalizeValue(match[1]);
        const unit = match[2];

        return unit === '%'
            ? `${number}%`
            : `${number} ${unit}`;
    }).join(' + ');

    if (normalized.length > 100) {
        throw new HttpError(
            400,
            'A concentração deve ter até 100 caracteres.'
        );
    }

    return normalized;
}

function normalizePresentation(value) {
    const presentation = text(
        value,
        'Apresentação',
        100
    );

    if (!presentations.includes(presentation)) {
        throw new HttpError(
            400,
            'Selecione uma apresentação farmacêutica válida.'
        );
    }

    return presentation;
}

module.exports = {
    units,
    presentations,
    normalizeConcentration,
    normalizePresentation
};