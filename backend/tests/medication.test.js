const test = require('node:test');
const assert = require('node:assert/strict');

const {
    normalizeConcentration,
    normalizePresentation
} = require('../services/medication');

test('normaliza concentrações simples', () => {
    assert.equal(
        normalizeConcentration('500mg'),
        '500 mg'
    );

    assert.equal(
        normalizeConcentration(' 500 mg '),
        '500 mg'
    );

    assert.equal(
        normalizeConcentration('0.9%'),
        '0,9%'
    );

    assert.equal(
        normalizeConcentration('50 mg/mL'),
        '50 mg/mL'
    );

    assert.equal(
        normalizeConcentration('250 mg/5 mL'),
        '250 mg/5 mL'
    );
});

test('valida concentrações combinadas', () => {
    assert.equal(
        normalizeConcentration('500mg+125mg'),
        '500 mg + 125 mg'
    );
});

test('recusa concentrações inválidas', () => {
    const invalid = [
        '',
        null,
        'qualquer texto',
        '500',
        '500 banana',
        '-500 mg',
        '0 mg',
        '0,0 mg',
        '500 MG',
        '500 mg +',
        '1e3 mg'
    ];

    for (const value of invalid) {
        assert.throws(
            () => normalizeConcentration(value),
            { status: 400 }
        );
    }
});

test('valida apresentações farmacêuticas', () => {
    assert.equal(
        normalizePresentation('Comprimido'),
        'Comprimido'
    );

    assert.equal(
        normalizePresentation('Cápsula'),
        'Cápsula'
    );

    assert.throws(
        () => normalizePresentation('qualquer texto'),
        { status: 400 }
    );
});