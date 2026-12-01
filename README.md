# FarmaNorte

Sistema de Gestão Farmacêutica e Distribuição de Medicamentos.

## Sobre o projeto

O FarmaNorte é um projeto acadêmico desenvolvido no Instituto de Ciências Exatas e Tecnologia (ICET) da Universidade Federal do Amazonas (UFAM), voltado à gestão farmacêutica das unidades de saúde dos municípios do Amazonas.

O sistema tem como objetivo facilitar o controle de estoque, a distribuição de medicamentos entre unidades de saúde, o registro das dispensações e a rastreabilidade das movimentações farmacêuticas.

## Funcionalidades

- Autenticação de usuários.
- Controle de acesso por perfil (RBAC).
- Cadastro de unidades de saúde.
- Cadastro de medicamentos.
- Controle de estoque por unidade.
- Registro de entradas e saídas classificadas.
- Registro da origem, destino ou local da ocorrência.
- Justificativa obrigatória nas movimentações manuais.
- Ajustes de inventário.
- Alertas de estoque baixo.
- Dashboard gerencial.
- Transferências entre unidades.
- Histórico de movimentações com rastreabilidade.
- Dispensação com anexo de receita médica.
- Gerenciamento de usuários.

## Classificação das movimentações

### Entradas

| Motivo | Informação complementar |
| --- | --- |
| Recebimento de fornecedor | Fornecedor ou origem |
| Ajuste de inventário | Justificativa da diferença identificada |

### Saídas

| Motivo | Informação complementar |
| --- | --- |
| Vencimento | Destino responsável pelo descarte |
| Avaria | Local de segregação ou setor responsável |
| Perda | Local da ocorrência |
| Devolução ao fornecedor | Fornecedor destinatário |
| Recolhimento para análise | Setor responsável pela análise |
| Consumo interno | Departamento destinatário |
| Ajuste de inventário | Justificativa da diferença identificada |

Todas as movimentações manuais exigem justificativa.

A informação complementar é obrigatória, exceto nos ajustes de inventário.

As transferências entre unidades e as dispensações continuam sendo realizadas em seus respectivos módulos, gerando registros automáticos no histórico.

As classificações representam motivos administrativos de movimentação e não constituem um fluxo completo de descarte, quarentena ou análise farmacêutica.

## Tecnologias utilizadas

### Frontend

- React
- Vite
- JavaScript e JSX
- HTML5
- CSS3
- Fetch API

### Backend

- Node.js
- Express
- CORS
- Dotenv
- Node PostgreSQL (pg)

### Banco de dados

- PostgreSQL
- SQL
- Chaves primárias e estrangeiras
- Restrições de integridade
- Transações

### Versionamento

- Git
- GitHub

## Arquitetura

O sistema utiliza uma arquitetura cliente-servidor, separando a interface, a API REST e o banco de dados.

```text
Frontend React
      |
   HTTP/JSON
      |
API REST - Express
      |
Controllers e Services
      |
PostgreSQL
```

## Perfis de acesso

| Perfil | Responsabilidade |
| --- | --- |
| Administrador | Gerenciamento geral do sistema e dos usuários. |
| Gestor | Gerenciamento de medicamentos, unidades, estoques e transferências. |
| Farmacêutico | Consulta de medicamentos, estoques e registro de dispensações. |

## Estrutura do projeto

```text
FarmaNorte/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   ├── scripts/
│   ├── services/
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── database/
│   ├── schema.sql
│   ├── permissions.sql
│   └── upgrade_movimentacoes.sql
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── Docs/
│   ├── API.md
│   ├── CASOS_DE_USO.md
│   ├── MODELAGEM.md
│   └── TESTES.md
├── .gitignore
└── README.md
```

## Pré-requisitos

- Node.js 22.12 ou superior, preferencialmente LTS.
- NPM.
- PostgreSQL.
- Git.
- Visual Studio Code ou outro editor de código.

## Instalação e execução

### 1. Clonar o repositório

```bash
git clone https://github.com/pJhevison/FarmaNorte.git
cd FarmaNorte
git checkout develop
```

### 2. Configurar o banco de dados

Com o PostgreSQL em execução, utilize o terminal com as ferramentas do PostgreSQL disponíveis:

```bash
createuser -h 127.0.0.1 -U postgres -P --no-superuser --no-createdb --no-createrole farmanorte_app

createdb -h 127.0.0.1 -U postgres farmanorte

psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/schema.sql

psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/permissions.sql
```

Esses comandos criam o usuário da aplicação, o banco de dados, as tabelas e as permissões necessárias.

### Atualização de bancos existentes

Para bancos criados antes da atualização de 01/12/2026, recomenda-se realizar um backup antes de executar a migração.

```bash
pg_dump -h 127.0.0.1 -U postgres -d farmanorte -F c -f farmanorte_backup.backup
```

Armazene o backup em um local seguro, fora do repositório Git.

Após verificar o backup, execute:

```bash
psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/upgrade_movimentacoes.sql
```

A migração adiciona os seguintes campos à tabela movimentacoes:

| Campo | Tipo |
| --- | --- |
| motivo | VARCHAR(40) |
| contraparte | VARCHAR(150) |

Os registros anteriores são preservados. Os novos campos permitem valores nulos para manter a compatibilidade com as movimentações históricas, transferências e dispensações.

A obrigatoriedade dos campos nas novas movimentações manuais é validada pelo backend.

### 3. Configurar o backend

```bash
cd backend
npm ci
```

Copie o arquivo `.env.example` para `.env` e configure as variáveis de ambiente:

```env
PORT=3000
PGHOST=127.0.0.1
PGPORT=5432
PGDATABASE=farmanorte
PGUSER=farmanorte_app
PGPASSWORD=
DEMO_ADMIN_EMAIL=admin@farmanorte.test
DEMO_ADMIN_PASSWORD=
```

Preencha PGPASSWORD com a senha do usuário do PostgreSQL e DEMO_ADMIN_PASSWORD com uma senha própria de, no mínimo, 10 caracteres.

### 4. Criar os dados de demonstração

```bash
npm run seed:demo
```

Esta etapa destina-se à configuração inicial do ambiente de demonstração.

### 5. Iniciar o backend

```bash
npm run dev
```

API REST:

http://127.0.0.1:3000/api

Verificação da API e do banco:

http://127.0.0.1:3000/api/health

### 6. Iniciar o frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm ci
npm run dev
```

Acesse:

http://127.0.0.1:5173/

Utilize o e-mail e a senha do administrador configurados no arquivo .env para o primeiro acesso.

## Testes automatizados

Na pasta backend, execute:

```bash
npm test
```

Para os testes de integração, mantenha o backend em execução:

```bash
npm run test:integration
```

O teste de integração deve ser executado em um banco de demonstração, pois cria registros fictícios e preserva o histórico das operações.

### Resultados obtidos em 30/11/2026

- Testes unitários: 4 aprovados e 0 falhas.
- Autenticação: aprovada.
- CRUD de medicamentos: aprovado.
- Controle de acesso: aprovado nos cenários testados.
- Controle de estoque: aprovado.
- Transferências: aprovadas.
- Dispensação: aprovada.
- Anexos: aprovados.
- Logout: aprovado.
- Build do frontend: aprovado.

### Resultados obtidos em 01/12/2026

Após a implementação da classificação e rastreabilidade das movimentações, foram realizados novos testes automatizados.

| Indicador | Resultado |
| --- | --- |
| Testes unitários | 5 aprovados |
| Falhas nos testes unitários | 0 |
| Verificações reportadas pelo script de integração | 13 aprovadas |
| Tempo dos testes unitários | 302,606 ms |
| Resultado da integração | Aprovado |

Funcionalidades verificadas:

- Autenticação e acesso protegido.
- CRUD de medicamentos e cadastro de unidades.
- Controle de permissões por perfil.
- Recusa de movimentações inválidas.
- Entrada classificada com registro da origem.
- Saída classificada com registro da contraparte.
- Bloqueio de saída com saldo insuficiente.
- Ajuste de inventário sem contraparte.
- Transferência entre unidades.
- Dispensação e download da receita.
- Conferência dos saldos finais no PostgreSQL.
- Histórico e rastreabilidade das movimentações.
- Dashboard e encerramento da sessão.

## Build do frontend

Na pasta frontend:

```bash
npm run build
npm run preview
```

A versão compilada fica disponível na pasta dist.

## Segurança e integridade

- Armazenamento de senhas utilizando hash com salt.
- Autenticação por token.
- Controle de acesso baseado em perfis.
- Validação de dados no backend.
- Consultas SQL parametrizadas.
- Transações para operações de estoque.
- Restrições de integridade no PostgreSQL.
- Validação de anexos.
- Proteção de credenciais e anexos contra versionamento acidental pelo Git.
- Bloqueio de movimentações incompatíveis com o tipo selecionado.
- Obrigatoriedade de justificativa nas movimentações manuais.
- Preservação do histórico das operações.

## Estratégia de versionamento

O projeto utiliza um fluxo de desenvolvimento simplificado:

- main: versão principal e validada.
- develop: desenvolvimento, implementação e testes.

Os commits seguem convenções semânticas, como feat, fix, test, docs e chore.

### Atualização de 01/12/2026

| Commit | Implementação |
| --- | --- |
| 6c670d6 | Campos de rastreabilidade no banco de dados |
| c27a250 | Classificação e validação no backend |
| a10106f | Formulários e rastreabilidade no frontend |
| 77c2e0e | Testes de integração e integridade do estoque |

## Documentação técnica

- [Documentação da API REST](Docs/API.md)
- [Requisitos e modelagem de dados](Docs/MODELAGEM.md)
- [Casos de uso](Docs/CASOS_DE_USO.md)
- [Testes e validação](Docs/TESTES.md)

## Status do projeto

Versão acadêmica funcional, validada em ambiente local.

A atualização de 01/12/2026 amplia a rastreabilidade das movimentações de estoque, preservando a estrutura relacional original e as funcionalidades de transferência e dispensação.

## Limitações e melhorias futuras

- Controle de medicamentos por lote.
- Controle individualizado de datas de validade.
- Anexos fotográficos para ocorrências de estoque.
- Fluxos de aprovação por setor responsável.
- Controle de estoque em quarentena.
- Registro da confirmação de recebimento das transferências.
- Relatórios gerenciais avançados.

Essas funcionalidades representam possibilidades de evolução e não fazem parte da implementação atual.

O sistema utiliza dados fictícios para demonstração e não está destinado ao uso clínico em produção sem avaliações adicionais de segurança, privacidade e conformidade.

## Autor

Pedro Jhevison Menezes de Souza

Graduando em Bacharelado em Sistemas de Informação

Universidade Federal do Amazonas - UFAM

Instituto de Ciências Exatas e Tecnologia - ICET

Itacoatiara - Amazonas

2026
