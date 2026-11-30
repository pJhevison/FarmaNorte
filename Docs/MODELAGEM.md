# Requisitos e Modelagem de Dados - FarmaNorte

## 1. Contextualização

O FarmaNorte é um sistema acadêmico de gestão farmacêutica desenvolvido para auxiliar no controle de estoque, na distribuição e na dispensação de medicamentos nas unidades de saúde do Amazonas.

## 2. Objetivo geral

Centralizar informações relacionadas aos medicamentos e às unidades de saúde, proporcionando maior organização, controle e rastreabilidade das operações farmacêuticas.

## 3. Requisitos funcionais

| Código | Requisito |
| --- | --- |
| RF01 | Permitir autenticação e encerramento de sessão. |
| RF02 | Permitir o cadastro de unidades de saúde. |
| RF03 | Permitir o cadastro de medicamentos. |
| RF04 | Controlar o estoque por unidade de saúde. |
| RF05 | Registrar entradas e saídas de medicamentos. |
| RF06 | Identificar medicamentos com estoque baixo. |
| RF07 | Apresentar indicadores em um dashboard. |
| RF08 | Permitir transferências entre unidades. |
| RF09 | Consultar o histórico de movimentações. |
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
```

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

## 14. Modelo físico

A implementação física do banco está disponível em:

- database/schema.sql
- database/permissions.sql

O sistema utiliza PostgreSQL e uma conta específica para a aplicação, evitando a necessidade de conectar o backend como superusuário.

## 15. Limitações

O FarmaNorte é um protótipo acadêmico executado em ambiente local. As sessões são armazenadas em memória e os anexos são armazenados no sistema de arquivos.

Para utilização em produção, seriam necessárias avaliações adicionais de segurança, privacidade, infraestrutura e conformidade com a legislação aplicável.

---

FarmaNorte - UFAM/ICET - 2026.