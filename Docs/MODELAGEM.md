# Requisitos e Modelagem de Dados - FarmaNorte

## 1. Contextualização

O FarmaNorte é um sistema acadêmico de gestão farmacêutica desenvolvido para auxiliar no controle de estoque, na distribuição e na dispensação de medicamentos nas unidades de saúde do Amazonas.

O sistema também permite classificar as movimentações de estoque, identificando os motivos das entradas e saídas, a origem, o destino ou o local da ocorrência e a justificativa apresentada pelo usuário responsável.

## 2. Objetivo geral

Centralizar informações relacionadas aos medicamentos e às unidades de saúde, proporcionando maior organização, controle e rastreabilidade das operações farmacêuticas.

## 3. Requisitos funcionais

| Código | Requisito |
| --- | --- |
| RF01 | Permitir autenticação e encerramento de sessão. |
| RF02 | Permitir o cadastro de unidades de saúde. |
| RF03 | Permitir o cadastro de medicamentos. |
| RF04 | Controlar o estoque por unidade de saúde. |
| RF05 | Registrar entradas e saídas classificadas por motivo, com justificativa e informação complementar quando aplicável. |
| RF06 | Identificar medicamentos com estoque baixo. |
| RF07 | Apresentar indicadores em um dashboard. |
| RF08 | Permitir transferências entre unidades. |
| RF09 | Consultar o histórico de movimentações, incluindo motivo, origem, destino, justificativa e profissional responsável. |
| RF10 | Registrar dispensações com anexo de receita. |
| RF11 | Gerenciar usuários e perfis de acesso. |

## 4. Requisitos não funcionais

| Código | Requisito |
| --- | --- |
| RNF01 | Possuir interface responsiva e intuitiva. |
| RNF02 | Utilizar arquitetura cliente-servidor. |
| RNF03 | Utilizar PostgreSQL para persistência dos dados. |
| RNF04 | Proteger senhas utilizando hash com salt. |
| RNF05 | Controlar o acesso conforme o perfil do usuário. |
| RNF06 | Garantir integridade por meio de restrições e transações. |
| RNF07 | Utilizar API REST para comunicação entre as camadas. |
| RNF08 | Utilizar Git e GitHub para versionamento. |
| RNF09 | Possuir documentação técnica e testes automatizados. |
| RNF10 | Manter credenciais e anexos fora do repositório. |

## 5. Perfis de acesso

| Funcionalidade | Administrador | Gestor | Farmacêutico |
| --- | --- | --- | --- |
| Dashboard | Sim | Sim | Sim |
| Consultar medicamentos | Sim | Sim | Sim |
| Gerenciar medicamentos | Sim | Sim | Não |
| Consultar unidades | Sim | Sim | Sim |
| Gerenciar unidades | Sim | Sim | Não |
| Consultar estoques | Sim | Sim | Sim |
| Movimentar estoque | Sim | Sim | Não |
| Consultar transferências | Sim | Sim | Sim |
| Realizar transferências | Sim | Sim | Não |
| Consultar histórico | Sim | Sim | Sim |
| Registrar e consultar dispensações | Sim | Não | Sim |
| Gerenciar usuários | Sim | Não | Não |

## 6. Regras de negócio

- RN01: Cada usuário deve possuir um e-mail único.
- RN02: O perfil deve ser administrador, gestor ou farmacêutico.
- RN03: A quantidade em estoque não pode ser negativa.
- RN04: As quantidades movimentadas devem ser inteiras e positivas.
- RN05: Uma transferência deve possuir origem e destino diferentes.
- RN06: Não é permitido retirar quantidade superior ao saldo disponível.
- RN07: A dispensação exige uma receita anexada.
- RN08: Os anexos devem possuir formato PDF, PNG ou JPEG e tamanho máximo de 5 MB.
- RN09: As operações devem identificar o usuário responsável.
- RN10: O estoque deve ser atualizado durante transferências e dispensações.
- RN11: Registros vinculados por chaves estrangeiras não podem ser excluídos enquanto possuírem referências.
- RN12: O alerta de estoque baixo ocorre quando a quantidade é menor ou igual ao estoque mínimo.
- RN13: Toda movimentação manual deve possuir um motivo compatível com o tipo de operação.
- RN14: Toda movimentação manual deve possuir uma justificativa com até 500 caracteres.
- RN15: A informação de origem, destino ou local da ocorrência é obrigatória nas movimentações manuais, exceto nos ajustes de inventário.
- RN16: Transferências e dispensações devem ser registradas em seus respectivos módulos, não sendo motivos disponíveis no formulário de movimentação manual.
- RN17: Os registros anteriores à atualização devem ser preservados, mesmo quando não possuírem classificação.
- RN18: As movimentações vinculadas a transferências e dispensações são identificadas por suas respectivas chaves estrangeiras.

### 6.1. Classificação das entradas

| Motivo | Identificador | Informação complementar |
| --- | --- | --- |
| Recebimento de fornecedor | fornecimento | Fornecedor ou origem |
| Ajuste de inventário | ajuste_inventario | Não se aplica |

### 6.2. Classificação das saídas

| Motivo | Identificador | Informação complementar |
| --- | --- | --- |
| Vencimento | vencimento | Destino responsável pelo descarte |
| Avaria | avaria | Local de segregação ou setor responsável |
| Perda | perda | Local da ocorrência |
| Devolução ao fornecedor | devolucao_fornecedor | Fornecedor destinatário |
| Recolhimento para análise | recolhimento_analise | Setor responsável pela análise |
| Consumo interno | consumo_interno | Departamento destinatário |
| Ajuste de inventário | ajuste_inventario | Não se aplica |

A justificativa é obrigatória em todos os motivos de movimentação manual.

Nos ajustes de inventário, o campo contraparte permanece nulo, pois a operação representa uma correção de saldo baseada na diferença identificada.

As classificações são validadas pelo backend antes da atualização do estoque.

### 6.3. Fluxo de validação das movimentações manuais

```mermaid
flowchart TD
    A[Iniciar movimentacao] --> B[Selecionar unidade e medicamento]
    B --> C[Informar quantidade e tipo]
    C --> D[Selecionar motivo]
    D --> E{Ajuste de inventario?}
    E -->|Sim| G[Informar justificativa]
    E -->|Nao| F[Informar contraparte]
    F --> G
    G --> H{Dados validos?}
    H -->|Nao| I[HTTP 400]
    H -->|Sim| J[Iniciar transacao]
    J --> K{Estoque pode ser atualizado?}
    K -->|Nao| L[Rollback e HTTP 409]
    K -->|Sim| M[Atualizar estoque]
    M --> N[Registrar movimentacao]
    N --> O[Commit]
    O --> P[HTTP 201]
```

## 7. Modelo conceitual

O banco de dados possui sete entidades principais:

- Usuários.
- Unidades de saúde.
- Medicamentos.
- Estoques.
- Transferências.
- Dispensações.
- Movimentações.

Uma unidade de saúde pode possuir vários medicamentos em estoque. Um medicamento também pode estar presente em várias unidades.

Esse relacionamento muitos-para-muitos é representado pela entidade associativa Estoques.

A entidade Movimentações registra as entradas e saídas de medicamentos, identificando o estoque relacionado, o usuário responsável, a quantidade, a data e as informações de rastreabilidade.

A atualização de 01/12/2026 acrescentou os atributos motivo e contraparte, sem modificar a quantidade de entidades ou os relacionamentos existentes.

## 8. Diagrama Entidade-Relacionamento (DER)

```mermaid
erDiagram
    USUARIOS ||--o{ TRANSFERENCIAS : realiza
    USUARIOS ||--o{ DISPENSACOES : registra
    USUARIOS ||--o{ MOVIMENTACOES : realiza

    UNIDADES_SAUDE ||--o{ ESTOQUES : possui
    MEDICAMENTOS ||--o{ ESTOQUES : integra

    UNIDADES_SAUDE ||--o{ TRANSFERENCIAS : origem
    UNIDADES_SAUDE ||--o{ TRANSFERENCIAS : destino
    MEDICAMENTOS ||--o{ TRANSFERENCIAS : transferido

    UNIDADES_SAUDE ||--o{ DISPENSACOES : atende
    MEDICAMENTOS ||--o{ DISPENSACOES : dispensado

    ESTOQUES ||--o{ MOVIMENTACOES : registra

    TRANSFERENCIAS o|--o{ MOVIMENTACOES : gera
    DISPENSACOES o|--o{ MOVIMENTACOES : gera

    MOVIMENTACOES {
        int id PK
        int unidade_id FK
        int medicamento_id FK
        int usuario_id FK
        int transferencia_id FK
        int dispensacao_id FK
        varchar tipo
        int quantidade
        text observacao
        timestamptz criado_em
        varchar motivo
        varchar contraparte
    }
```

Os relacionamentos permanecem os mesmos. Os novos atributos pertencem exclusivamente à entidade Movimentações.

## 9. Modelo lógico relacional

### USUARIOS

- id (PK)
- nome
- email (UNIQUE)
- senha_hash
- perfil
- ativo
- criado_em

### UNIDADES_SAUDE

- id (PK)
- nome
- municipio
- endereco
- telefone
- ativo
- criado_em

### MEDICAMENTOS

- id (PK)
- nome
- principio_ativo
- concentracao
- apresentacao
- ativo
- criado_em

### ESTOQUES

- unidade_id (PK, FK)
- medicamento_id (PK, FK)
- quantidade
- estoque_minimo
- atualizado_em

### TRANSFERENCIAS

- id (PK)
- unidade_origem_id (FK)
- unidade_destino_id (FK)
- medicamento_id (FK)
- usuario_id (FK)
- quantidade
- criado_em

### DISPENSACOES

- id (PK)
- paciente_nome
- unidade_id (FK)
- medicamento_id (FK)
- usuario_id (FK)
- quantidade
- receita_arquivo
- criado_em

### MOVIMENTACOES

- id (PK)
- unidade_id (FK composta)
- medicamento_id (FK composta)
- usuario_id (FK)
- transferencia_id (FK opcional)
- dispensacao_id (FK opcional)
- tipo
- quantidade
- observacao
- criado_em
- motivo
- contraparte

### 9.1. Dicionário de dados da tabela movimentacoes

| Campo | Tipo | Restrição ou finalidade |
| --- | --- | --- |
| id | INTEGER | Chave primária com geração automática |
| unidade_id | INTEGER | Parte da chave estrangeira composta |
| medicamento_id | INTEGER | Parte da chave estrangeira composta |
| usuario_id | INTEGER | Chave estrangeira do usuário responsável |
| transferencia_id | INTEGER | Chave estrangeira opcional |
| dispensacao_id | INTEGER | Chave estrangeira opcional |
| tipo | VARCHAR(10) | Entrada ou saída |
| quantidade | INTEGER | Quantidade inteira e positiva |
| observacao | TEXT | Justificativa obrigatória nas movimentações manuais, validada pelo backend |
| criado_em | TIMESTAMPTZ | Data e hora do registro |
| motivo | VARCHAR(40) | Classificação da movimentação manual |
| contraparte | VARCHAR(150) | Origem, destino ou local relacionado à operação |

Os campos motivo e contraparte permitem valores nulos no PostgreSQL para preservar a compatibilidade com os registros históricos e as movimentações automáticas.

A obrigatoriedade condicional desses campos é aplicada pelo backend nas novas movimentações manuais.

## 10. Integridade do banco de dados

### Chaves primárias

Identificam exclusivamente os registros de cada tabela.

A tabela estoques utiliza uma chave primária composta:

```sql
PRIMARY KEY (unidade_id, medicamento_id)
```

Isso impede a duplicidade de estoque para o mesmo medicamento na mesma unidade.

### Chaves estrangeiras

Garantem a integridade referencial entre as tabelas.

```sql
REFERENCES medicamentos(id)
```

### Restrições CHECK

Garantem o cumprimento de regras diretamente no PostgreSQL.

Validação do perfil:

```sql
CHECK (
    perfil IN (
        'administrador',
        'gestor',
        'farmaceutico'
    )
)
```

Proteção contra estoque negativo:

```sql
CHECK (quantidade >= 0)
```

Validação das quantidades movimentadas:

```sql
CHECK (quantidade > 0)
```

Validação das transferências:

```sql
CHECK (unidade_origem_id <> unidade_destino_id)
```

Uma movimentação não pode estar associada simultaneamente a uma transferência e uma dispensação:

```sql
CHECK (
    transferencia_id IS NULL
    OR dispensacao_id IS NULL
)
```

### 10.1. Validação das novas movimentações

As regras de classificação são implementadas na função manualMovement(), localizada em:

backend/services/validation.js

A função é utilizada pelo controller de movimentações antes da execução da transação de estoque.

São verificadas:

- Compatibilidade entre tipo e motivo.
- Presença da informação complementar quando necessária.
- Limite de 150 caracteres para contraparte.
- Justificativa obrigatória.
- Limite de 500 caracteres para justificativa.

Dados inválidos são rejeitados com HTTP 400.

Operações com saldo insuficiente são rejeitadas com HTTP 409.

Essas regras de classificação são implementadas na aplicação e não representam novas restrições CHECK ou NOT NULL no PostgreSQL.

## 11. Índices

O banco utiliza índices para auxiliar na integridade e no desempenho das consultas.

- usuarios_email_normalizado: impede e-mails duplicados independentemente de letras maiúsculas ou minúsculas.
- movimentacoes_data_idx: auxilia nas consultas ordenadas pela data das movimentações.
- estoques_medicamento_idx: auxilia nas consultas de estoque por medicamento.

## 12. Transações

As operações de transferência, movimentação e dispensação utilizam transações no PostgreSQL.

- BEGIN: inicia a transação.
- COMMIT: confirma as alterações.
- ROLLBACK: desfaz as alterações em caso de erro.

Durante uma transferência, o sistema reduz o estoque da origem, aumenta o estoque do destino e registra as movimentações correspondentes.

Caso alguma etapa falhe, as alterações da transação são desfeitas.

Nas movimentações manuais, o saldo e o registro de rastreabilidade são persistidos dentro da mesma transação.

Assim, uma falha durante o registro da movimentação não deve deixar o saldo alterado sem o histórico correspondente.

## 13. Arquitetura do sistema

```mermaid
flowchart TD
    A[Usuario] --> B[Frontend React]
    B -->|Fetch API - HTTP e JSON| C[API REST Express]
    C --> D[Middlewares]
    D --> E[Controllers]
    E --> F[Services]
    E --> G[Conexao PostgreSQL]
    F --> G
    G --> H[(Banco de dados)]
    F --> I[Armazenamento local de anexos]
```

### 13.1. Fluxo da movimentação manual

```mermaid
sequenceDiagram
    actor U as Usuario
    participant F as Frontend React
    participant A as API Express
    participant V as Validation Service
    participant S as Stock Service
    participant P as PostgreSQL

    U->>F: Preenche movimentacao
    F->>A: POST /api/movimentacoes
    A->>V: Valida motivo, contraparte e justificativa

    alt Dados invalidos
        V-->>A: Erro de validacao
        A-->>F: HTTP 400
    else Dados validos
        V-->>A: Dados validados
        A->>P: BEGIN
        A->>S: Atualizar saldo
        S->>P: UPDATE estoques
        alt Atualizacao rejeitada
            P-->>S: Saldo nao atualizado
            S-->>A: Erro
            A->>P: ROLLBACK
            A-->>F: HTTP 409
        else Atualizacao realizada
            A->>S: Registrar movimentacao
            S->>P: INSERT movimentacoes
            P-->>S: Registro criado
            A->>P: COMMIT
            A-->>F: HTTP 201
            F-->>U: Operacao registrada
        end
    end
```

O diagrama representa os principais caminhos da operação. Outras falhas durante a transação também resultam em ROLLBACK.

## 14. Modelo físico

A implementação física do banco está disponível em:

- database/schema.sql
- database/permissions.sql
- database/upgrade_movimentacoes.sql

O sistema utiliza PostgreSQL e uma conta específica para a aplicação, evitando a necessidade de conectar o backend como superusuário.

### 14.1. Migração do banco de dados

Em 01/12/2026, foi realizada uma atualização incremental da tabela movimentacoes.

```sql
BEGIN;

ALTER TABLE movimentacoes
    ADD COLUMN IF NOT EXISTS motivo VARCHAR(40),
    ADD COLUMN IF NOT EXISTS contraparte VARCHAR(150);

COMMIT;
```

Antes da execução, foi realizado um backup do banco de dados.

A migração foi executada com sucesso e os novos campos foram confirmados mediante consulta ao information_schema.columns.

A atualização não exigiu exclusão ou recriação das tabelas existentes.

## 15. Limitações

O FarmaNorte é um protótipo acadêmico executado em ambiente local. As sessões são armazenadas em memória e os anexos são armazenados no sistema de arquivos.

A classificação das movimentações amplia a rastreabilidade administrativa, mas não implementa um processo completo de descarte, recolhimento ou análise farmacêutica.

Ainda não estão implementados:

- Controle individualizado de lotes.
- Controle de datas de validade por lote.
- Anexos fotográficos de ocorrências de estoque.
- Fluxos de aprovação por setor.
- Estoques separados para quarentena.
- Confirmação de recebimento das transferências.
- Relatórios gerenciais avançados.

Para utilização em produção, seriam necessárias avaliações adicionais de segurança, privacidade, infraestrutura e conformidade com a legislação aplicável.

## 16. Validação da atualização

A atualização foi validada em 01/12/2026.

Resultados:

- Migração do PostgreSQL executada com sucesso.
- Cinco testes unitários aprovados.
- Nenhuma falha nos testes unitários.
- Treze verificações reportadas pelo script de integração.
- Integração aprovada com sucesso.
- Registro e recuperação das informações de rastreabilidade.
- Bloqueio de movimentações inválidas.
- Preservação das funcionalidades de transferência e dispensação.

No cenário automatizado de integração, o estoque final apresentou 13 unidades na origem e 5 unidades no destino, conforme os valores esperados.

### Versionamento da atualização

| Commit | Descrição |
| --- | --- |
| 6c670d6 | Atualização da estrutura do banco |
| c27a250 | Classificação e validação das movimentações |
| a10106f | Atualização do frontend |
| 77c2e0e | Validação automatizada da rastreabilidade |

---

FarmaNorte - UFAM/ICET - 2026.