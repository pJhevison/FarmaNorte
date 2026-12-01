BEGIN;

CREATE TABLE IF NOT EXISTS usuarios (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    perfil VARCHAR(20) NOT NULL CHECK (
        perfil IN ('administrador', 'gestor', 'farmaceutico')
    ),
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS unidades_saude (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    municipio VARCHAR(100) NOT NULL,
    endereco VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS medicamentos (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    principio_ativo VARCHAR(150),
    concentracao VARCHAR(100) NOT NULL,
    apresentacao VARCHAR(100) NOT NULL,
    ativo BOOLEAN NOT NULL DEFAULT TRUE,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS estoques (
    unidade_id INTEGER NOT NULL REFERENCES unidades_saude(id),
    medicamento_id INTEGER NOT NULL REFERENCES medicamentos(id),
    quantidade INTEGER NOT NULL DEFAULT 0 CHECK (quantidade >= 0),
    estoque_minimo INTEGER NOT NULL DEFAULT 10 CHECK (estoque_minimo >= 0),
    atualizado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (unidade_id, medicamento_id)
);

CREATE TABLE IF NOT EXISTS transferencias (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    unidade_origem_id INTEGER NOT NULL REFERENCES unidades_saude(id),
    unidade_destino_id INTEGER NOT NULL REFERENCES unidades_saude(id),
    medicamento_id INTEGER NOT NULL REFERENCES medicamentos(id),
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CHECK (unidade_origem_id <> unidade_destino_id)
);

CREATE TABLE IF NOT EXISTS dispensacoes (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    paciente_nome VARCHAR(150) NOT NULL,
    unidade_id INTEGER NOT NULL REFERENCES unidades_saude(id),
    medicamento_id INTEGER NOT NULL REFERENCES medicamentos(id),
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    receita_arquivo VARCHAR(255) NOT NULL,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS movimentacoes (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    unidade_id INTEGER NOT NULL,
    medicamento_id INTEGER NOT NULL,
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id),
    transferencia_id INTEGER REFERENCES transferencias(id),
    dispensacao_id INTEGER REFERENCES dispensacoes(id),
    tipo VARCHAR(10) NOT NULL CHECK (
        tipo IN ('entrada', 'saida')
    ),
    quantidade INTEGER NOT NULL CHECK (quantidade > 0),
    observacao TEXT,
    criado_em TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (unidade_id, medicamento_id)
        REFERENCES estoques(unidade_id, medicamento_id),
    CHECK (transferencia_id IS NULL OR dispensacao_id IS NULL)
);

ALTER TABLE movimentacoes
    ADD COLUMN IF NOT EXISTS motivo VARCHAR(40),
    ADD COLUMN IF NOT EXISTS contraparte VARCHAR(150);

CREATE UNIQUE INDEX IF NOT EXISTS usuarios_email_normalizado
ON usuarios (LOWER(email));

CREATE INDEX IF NOT EXISTS movimentacoes_data_idx
ON movimentacoes (criado_em DESC);

CREATE INDEX IF NOT EXISTS estoques_medicamento_idx
ON estoques (medicamento_id);

COMMIT;