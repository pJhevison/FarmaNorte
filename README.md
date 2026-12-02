# FarmaNorte

Sistema de Gestão Farmacêutica e Distribuição de Medicamentos.

![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-green)
![React](https://img.shields.io/badge/Frontend-React-61DAFB)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-4169E1)
![UFAM](https://img.shields.io/badge/Projeto%20Acadêmico-UFAM%20%2F%20ICET-blue)

## 🚀 Execução rápida — Windows

O FarmaNorte possui um inicializador automático responsável pela configuração do ambiente e pela execução do sistema, eliminando a necessidade de criar manualmente o banco de dados, as tabelas, os usuários e as permissões.

### Pré-requisitos

- Git.
- Node.js 22.12 ou superior, preferencialmente uma versão LTS compatível com o projeto.
- NPM.
- PostgreSQL instalado e em execução na porta 5432.
- Senha do usuário administrativo `postgres`.
- Conexão com a internet para a instalação inicial das dependências.

### 1. Clonar o repositório

```bash
git clone https://github.com/pJhevison/FarmaNorte.git
cd FarmaNorte
```

### 2. Executar o sistema

Clique duas vezes no arquivo `iniciar.bat`, localizado na raiz do projeto, ou execute pelo PowerShell:

```powershell
.\iniciar.bat
```

Na primeira execução, informe a senha do usuário administrativo `postgres` do seu próprio computador, quando solicitada.

O inicializador será responsável por:

- Verificar a compatibilidade do Node.js.
- Instalar as dependências do backend.
- Instalar as dependências do frontend.
- Criar o banco de dados `farmanorte_demo`.
- Criar o usuário `farmanorte_demo_app`.
- Executar a estrutura SQL do banco.
- Criar as tabelas, atributos e restrições de integridade.
- Configurar as permissões de acesso.
- Gerar automaticamente as credenciais da aplicação.
- Criar o arquivo `.env`.
- Cadastrar o administrador.
- Inserir dados fictícios para demonstração.
- Inicializar o backend.
- Inicializar o frontend.
- Verificar a disponibilidade dos serviços.
- Abrir o sistema no navegador.

Não é necessário acessar o pgAdmin ou executar comandos SQL manualmente.

### 3. Acessar o FarmaNorte

**Endereço do sistema:**

http://localhost:5173

**E-mail inicial do administrador:**

```text
admin@farmanorte.test
```

**Senha inicial:**

A senha será gerada automaticamente e apresentada no terminal durante a primeira instalação.

Também poderá ser consultada na variável `DEMO_ADMIN_PASSWORD` do arquivo:

```text
backend/.env
```

Essa variável contém a senha inicial, desde que a senha da conta não tenha sido alterada posteriormente.

Cada nova instalação possui suas próprias credenciais.

### Execuções posteriores

Para utilizar novamente o sistema, basta executar:

```powershell
.\iniciar.bat
```

O inicializador identifica as configurações existentes, evitando a recriação desnecessária do banco de dados e preservando os registros anteriores.

Quando as dependências não sofrerem alterações e já tiverem sido instaladas pelo inicializador, sua reinstalação será dispensada.

### Encerrar o sistema

No terminal do inicializador, pressione:

```text
Ctrl + C
```

Caso o Windows solicite a confirmação de encerramento do arquivo em lotes, digite `S` e pressione Enter.

O PostgreSQL pode permanecer em execução.

### Solução de problemas na inicialização

| Problema | Orientação |
| --- | --- |
| Node.js não encontrado | Instalar uma versão compatível do Node.js |
| Falha na conexão com PostgreSQL | Verificar se o serviço está em execução |
| Falha na autenticação do PostgreSQL | Conferir a senha do usuário administrativo |
| Porta 3000 ocupada | Encerrar o backend anterior |
| Porta 5173 ocupada | Encerrar o frontend anterior |
| Falha na instalação das dependências | Verificar a conexão com a internet |
| Banco de demonstração existente sem arquivo .env | Recuperar a configuração anterior antes de prosseguir |
| Banco existente com estrutura desatualizada | Realizar backup e executar a migração correspondente |

O inicializador não exclui bancos de dados existentes nem redefine automaticamente suas credenciais.

### Segurança do ambiente de demonstração

O ambiente utiliza dados exclusivamente fictícios.

As credenciais são geradas localmente e não são enviadas ao GitHub.

A senha administrativa do PostgreSQL é utilizada temporariamente durante a configuração inicial e não é armazenada pelo inicializador no arquivo `.env`.

A instalação manual permanece disponível nas seções seguintes.

---

## Sobre o projeto

O FarmaNorte é um projeto acadêmico desenvolvido no Instituto de Ciências Exatas e Tecnologia (ICET) da Universidade Federal do Amazonas (UFAM), voltado à gestão farmacêutica das unidades de saúde dos municípios do Amazonas.

O sistema tem como objetivo facilitar o controle de estoque, a distribuição de medicamentos entre unidades de saúde, o registro das dispensações e a rastreabilidade das movimentações farmacêuticas.

A proposta busca contribuir para a organização das informações, a redução de inconsistências operacionais e o acompanhamento dos recursos farmacêuticos disponíveis nas unidades de saúde.

O FarmaNorte constitui um protótipo acadêmico e não substitui os sistemas oficiais de assistência farmacêutica utilizados pelo Sistema Único de Saúde.

## Objetivos

### Objetivo geral

Desenvolver um sistema web para auxiliar na gestão, no controle de estoque e na distribuição de medicamentos entre unidades de saúde.

### Objetivos específicos

- Centralizar as informações relacionadas aos medicamentos.
- Organizar os estoques por unidade de saúde.
- Registrar entradas e saídas de medicamentos.
- Permitir transferências entre unidades.
- Registrar dispensações com anexo de receita médica.
- Preservar o histórico das movimentações.
- Identificar estoques críticos.
- Controlar o acesso conforme o perfil do usuário.
- Garantir a integridade dos dados armazenados.
- Facilitar a instalação e a utilização do sistema.
- Promover melhorias de usabilidade e acessibilidade.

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
- Monitoramento da disponibilidade do sistema.
- Interface responsiva.
- Tela de login com identidade visual farmacêutica.
- Animações leves com controle de movimento.
- Ajuda contextual para acesso ao sistema.
- Instalação e inicialização automatizadas no Windows.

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

## Interface, usabilidade e acessibilidade

A interface do FarmaNorte foi desenvolvida com foco na clareza das informações, na consistência visual e na facilidade de utilização.

### Identidade visual

A identidade visual utiliza elementos relacionados à tecnologia, à saúde e à logística farmacêutica.

A tela de login apresenta:

- Identidade visual institucional.
- Ilustração farmacêutica em SVG.
- Cápsula animada.
- Elementos moleculares.
- Animações orbitais.
- Formulário de autenticação responsivo.
- Indicador de disponibilidade do sistema.
- Controle de exibição da senha.
- Ajuda contextual para autenticação.

### Desempenho

As animações são implementadas utilizando CSS e SVG, sem a necessidade de bibliotecas externas de animação, vídeos de fundo ou renderização tridimensional.

A proposta busca reduzir o consumo de recursos computacionais e manter a utilização do sistema adequada a dispositivos com diferentes capacidades de processamento.

### Acessibilidade

Entre os recursos implementados estão:

- Campos de formulário identificados por rótulos.
- Indicadores visuais de foco.
- Navegação por teclado nos controles nativos.
- Mensagens de erro e confirmação.
- Identificação da página selecionada.
- Layout responsivo.
- Controle para pausar e retomar as animações.
- Respeito à preferência de redução de movimento do dispositivo.
- Ocultação de elementos animados em telas menores.
- Textos alternativos em imagens informativas.
- Identificação acessível dos controles de autenticação.

### Heurísticas de Nielsen

O desenvolvimento da interface considera as dez heurísticas de usabilidade propostas por Jakob Nielsen:

1. Visibilidade do estado do sistema.
2. Correspondência entre o sistema e o mundo real.
3. Controle e liberdade do usuário.
4. Consistência e padrões.
5. Prevenção de erros.
6. Reconhecimento em vez de memorização.
7. Flexibilidade e eficiência de uso.
8. Estética e design minimalista.
9. Reconhecimento, diagnóstico e recuperação de erros.
10. Ajuda e documentação.

A avaliação heurística constitui uma atividade contínua de melhoria do projeto.

A implementação de recursos de usabilidade não representa, isoladamente, uma certificação de conformidade integral com padrões de acessibilidade.

## Tecnologias utilizadas

### Frontend

- React.
- Vite.
- JavaScript.
- JSX.
- HTML5.
- CSS3.
- SVG.
- Fetch API.

### Backend

- Node.js.
- Express.
- CORS.
- Dotenv.
- Node PostgreSQL (pg).

### Banco de dados

- PostgreSQL.
- SQL.
- Chaves primárias.
- Chaves estrangeiras.
- Restrições de integridade.
- Índices.
- Transações.

### Automação

- Node.js.
- Batch Script.
- Sistema de arquivos do Node.js.
- Gerenciamento de processos.
- Verificação de disponibilidade dos serviços.
- Geração criptográfica de credenciais.
- Automação da configuração do PostgreSQL.

### Versionamento

- Git.
- GitHub.
- Conventional Commits.
- Fluxo de desenvolvimento com branches main e develop.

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

### Frontend

Responsável pela apresentação das informações, interação com o usuário, validação inicial dos formulários e comunicação com a API REST.

### Backend

Responsável pelas regras de negócio, autenticação, autorização, validação dos dados, processamento das operações e comunicação com o PostgreSQL.

### Banco de dados

Responsável pelo armazenamento persistente das informações, relacionamentos, restrições e integridade dos registros.

### Inicializador automático

Responsável pela preparação do ambiente local e pelo gerenciamento da inicialização dos serviços.

```text
iniciar.bat
      |
iniciar-local.cjs
      |
Verificação do ambiente
      |
Instalação das dependências
      |
Configuração do PostgreSQL
      |
Criação do ambiente de demonstração
      |
Inicialização do backend
      |
Inicialização do frontend
      |
Abertura do navegador
```

## Perfis de acesso

| Perfil | Responsabilidade |
| --- | --- |
| Administrador | Gerenciamento geral do sistema e dos usuários |
| Gestor | Gerenciamento de medicamentos, unidades, estoques e transferências |
| Farmacêutico | Consulta de medicamentos, estoques e registro de dispensações |

O controle de acesso é realizado pelo backend, considerando as permissões associadas ao perfil autenticado.

## Modelo de dados

O banco de dados relacional é composto pelas seguintes tabelas:

| Tabela | Responsabilidade |
| --- | --- |
| usuarios | Armazenamento das contas e perfis de acesso |
| unidades_saude | Cadastro das unidades de saúde |
| medicamentos | Cadastro do catálogo farmacêutico |
| estoques | Controle dos saldos por medicamento e unidade |
| transferencias | Registro das transferências entre unidades |
| dispensacoes | Registro das dispensações e identificação dos anexos |
| movimentacoes | Histórico das entradas e saídas de estoque |

As tabelas utilizam relacionamentos, chaves estrangeiras, restrições e transações para preservar a integridade dos dados.

## Estrutura do projeto

```text
FarmaNorte/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middlewares/
│   ├── routes/
│   │   └── api.js
│   ├── scripts/
│   │   ├── seed.js
│   │   └── integration.js
│   ├── services/
│   ├── tests/
│   │   └── core.test.js
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── database/
│   ├── schema.sql
│   ├── permissions.sql
│   └── upgrade_movimentacoes.sql
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ApiStatus.jsx
│   │   │   ├── Icon.jsx
│   │   │   ├── Ui.jsx
│   │   │   └── Workspace.jsx
│   │   ├── pages/
│   │   │   ├── Catalog.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Operations.jsx
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   └── login.css
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── login.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── Docs/
│   ├── API.md
│   ├── CASOS_DE_USO.md
│   ├── MODELAGEM.md
│   └── TESTES.md
│
├── scripts/
│   └── iniciar-local.cjs
│
├── iniciar.bat
├── .gitignore
└── README.md
```

## Pré-requisitos para instalação manual

- Node.js 22.12 ou superior, preferencialmente uma versão LTS compatível com o projeto.
- NPM.
- PostgreSQL.
- Git.
- Visual Studio Code ou outro editor de código.
- Ferramentas de linha de comando do PostgreSQL.

## Instalação e execução manual (alternativa)

Esta modalidade é destinada aos desenvolvedores ou usuários que desejam configurar individualmente os componentes do sistema.

Para a instalação automatizada no Windows, utilize a seção de execução rápida disponível no início deste documento.

### 1. Clonar o repositório

```bash
git clone https://github.com/pJhevison/FarmaNorte.git
cd FarmaNorte
```

Para trabalhar na versão de desenvolvimento:

```bash
git checkout develop
```

### 2. Configurar o banco de dados

Com o PostgreSQL em execução, utilize o terminal com as ferramentas do PostgreSQL disponíveis.

Criar o usuário da aplicação:

```bash
createuser -h 127.0.0.1 -U postgres -P --no-superuser --no-createdb --no-createrole farmanorte_app
```

Criar o banco de dados:

```bash
createdb -h 127.0.0.1 -U postgres farmanorte
```

Criar as tabelas e restrições:

```bash
psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/schema.sql
```

Configurar as permissões:

```bash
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

Os registros anteriores são preservados.

Os novos campos permitem valores nulos para manter a compatibilidade com as movimentações históricas, transferências e dispensações.

A obrigatoriedade dos campos nas novas movimentações manuais é validada pelo backend.

Caso esteja utilizando o ambiente automatizado, considere o nome do banco `farmanorte_demo` nos procedimentos administrativos aplicáveis.

### 3. Configurar o backend

```bash
cd backend
npm ci
```

Copie o arquivo `.env.example` para `.env`.

No PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure as variáveis de ambiente:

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

Preencha `PGPASSWORD` com a senha do usuário da aplicação no PostgreSQL.

Preencha `DEMO_ADMIN_PASSWORD` com uma senha própria de, no mínimo, 10 caracteres.

Nunca envie o arquivo `.env` ao repositório GitHub.

### 4. Criar os dados de demonstração

```bash
npm run seed:demo
```

Esta etapa destina-se à configuração inicial do ambiente de demonstração.

O procedimento cria o administrador e os registros fictícios necessários para avaliar o funcionamento do sistema.

Contas existentes não têm suas senhas redefinidas automaticamente.

### 5. Iniciar o backend

```bash
npm run dev
```

Alternativamente:

```bash
npm start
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

Utilize o e-mail e a senha do administrador configurados no arquivo `.env` para o primeiro acesso.

## API REST

O backend disponibiliza rotas HTTP responsáveis pela comunicação com o frontend.

### Principais rotas

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | /api/health | Verifica a disponibilidade do sistema |
| POST | /api/auth/login | Autentica o usuário |
| GET | /api/auth/me | Consulta o usuário autenticado |
| POST | /api/auth/logout | Encerra a sessão |
| GET | /api/dashboard | Consulta os indicadores gerenciais |
| GET | /api/medicamentos | Lista medicamentos |
| POST | /api/medicamentos | Cadastra medicamentos |
| PUT | /api/medicamentos/:id | Atualiza medicamentos |
| DELETE | /api/medicamentos/:id | Exclui medicamentos quando permitido |
| GET | /api/unidades | Lista unidades de saúde |
| POST | /api/unidades | Cadastra unidades de saúde |
| GET | /api/estoques | Consulta os estoques |
| POST | /api/movimentacoes | Registra movimentações |
| GET | /api/movimentacoes | Consulta o histórico |
| POST | /api/transferencias | Registra transferências |
| GET | /api/transferencias | Lista transferências |
| POST | /api/dispensacoes | Registra dispensações |
| GET | /api/dispensacoes | Lista dispensações |
| GET | /api/dispensacoes/:id/receita | Realiza o download da receita |
| GET | /api/usuarios | Lista usuários |
| POST | /api/usuarios | Cadastra usuários |

As operações protegidas exigem autenticação e, quando aplicável, autorização conforme o perfil do usuário.

A documentação completa está disponível em:

[Documentação da API REST](Docs/API.md)

## Testes automatizados

Na pasta backend, execute:

```bash
npm test
```

Para os testes de integração, mantenha o backend em execução e utilize outro terminal:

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

### Resultados obtidos em 02/12/2026

Foram realizados testes manuais relacionados à modernização da interface e à automação da instalação do FarmaNorte em ambiente Windows 11.

#### Interface

| Cenário testado | Resultado |
| --- | --- |
| Carregamento da nova tela de login | Aprovado |
| Exibição da nova identidade visual | Aprovado |
| Funcionamento geral do login | Aprovado |

#### Instalação automatizada

| Cenário testado | Resultado |
| --- | --- |
| Verificação da compatibilidade do Node.js | Aprovado |
| Instalação automática das dependências do backend | Aprovado |
| Instalação automática das dependências do frontend | Aprovado |
| Execução com banco de dados existente | Aprovado |
| Preservação do arquivo .env existente | Aprovado |
| Conexão com o PostgreSQL | Aprovado |
| Preservação dos registros anteriores | Aprovado |
| Instalação limpa em uma cópia separada | Aprovado |
| Criação automática do ambiente de demonstração | Aprovado |
| Geração automática das credenciais | Aprovado |
| Inicialização do backend e frontend | Aprovado |
| Reinicialização do ambiente | Aprovado |

A instalação limpa foi realizada em uma cópia temporária do projeto, sem reutilizar o arquivo `.env` ou as dependências anteriormente instaladas no projeto original.

O teste simulou uma nova instalação do FarmaNorte em um computador com Node.js e PostgreSQL previamente instalados.

Os testes foram realizados e confirmados pelo desenvolvedor em ambiente local.

A validação formal de acessibilidade e a execução de novos testes automatizados de regressão permanecem previstas para as próximas etapas.

## Build do frontend

Na pasta frontend:

```bash
npm run build
```

Para visualizar a versão compilada:

```bash
npm run preview
```

A versão compilada fica disponível na pasta `dist`.

O backend deve permanecer em execução para que as funcionalidades dependentes da API estejam disponíveis.

## Segurança e integridade

O FarmaNorte utiliza mecanismos destinados à proteção das credenciais e à integridade das operações.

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
- Geração aleatória de credenciais durante a instalação automatizada.
- Utilização de um usuário de banco sem privilégios administrativos pela aplicação.
- Preservação das configurações locais existentes.
- Separação entre o banco de demonstração automatizado e o banco da instalação manual.

### Arquivos que não devem ser versionados

- Arquivos `.env` com credenciais.
- Diretórios `node_modules`.
- Arquivos de receitas médicas.
- Backups do banco de dados.
- Arquivos temporários.
- Logs locais.
- Arquivos gerados durante a compilação.

O projeto possui um arquivo `.gitignore` para reduzir o risco de versionamento acidental de arquivos locais sensíveis ou desnecessários.

Backups e demais arquivos sensíveis devem ser mantidos fora do repositório.

## Estratégia de versionamento

O projeto utiliza um fluxo de desenvolvimento simplificado, com separação entre a versão principal e a versão de desenvolvimento.

| Branch | Finalidade |
| --- | --- |
| main | Versão principal e validada |
| develop | Desenvolvimento, implementação e testes |

As novas funcionalidades são implementadas na branch develop.

Após a validação, as alterações são integradas à branch main.

### Convenção de commits

O projeto utiliza mensagens de commit organizadas semanticamente.

| Prefixo | Finalidade |
| --- | --- |
| feat | Implementação de novas funcionalidades |
| fix | Correção de erros |
| docs | Atualização da documentação |
| style | Alterações de apresentação ou formatação |
| refactor | Reestruturação do código |
| test | Criação ou atualização de testes |
| chore | Atividades de manutenção |

### Atualização de 01/12/2026

| Commit | Implementação |
| --- | --- |
| 6c670d6 | Campos de rastreabilidade no banco de dados |
| c27a250 | Classificação e validação no backend |
| a10106f | Formulários e rastreabilidade no frontend |
| 77c2e0e | Testes de integração e integridade do estoque |
| e2c30a0 | Atualização da documentação técnica |
| a3f7a34 | Integração das melhorias de rastreabilidade |

### Atualização de 02/12/2026

| Implementação | Descrição |
| --- | --- |
| Redesign do login | Modernização da identidade visual farmacêutica |
| Animações leves | Implementação utilizando SVG e CSS |
| Acessibilidade | Controle de movimento e melhorias nos formulários de autenticação |
| Indicador de conexão | Padronização das mensagens de disponibilidade |
| Inicializador automático | Automação da instalação e execução no Windows |
| Configuração do PostgreSQL | Criação automática do ambiente de demonstração |
| Gerenciamento de dependências | Instalação e reaproveitamento das dependências |
| Testes manuais | Validação da instalação limpa e reinicialização |
| Documentação | Guia de execução rápida e atualização do README |

Commit referente ao redesign do login:

```text
64e2d73 feat(frontend): moderniza login com animacoes leves e melhorias de acessibilidade
```

## Documentação técnica

- [Documentação da API REST](Docs/API.md)
- [Requisitos e modelagem de dados](Docs/MODELAGEM.md)
- [Casos de uso](Docs/CASOS_DE_USO.md)
- [Testes e validação](Docs/TESTES.md)

## Referências técnicas

- [Documentação oficial do React](https://react.dev/)
- [Documentação oficial do Vite](https://vite.dev/)
- [Documentação oficial do Node.js](https://nodejs.org/docs/)
- [Documentação oficial do Express](https://expressjs.com/)
- [Documentação oficial do PostgreSQL](https://www.postgresql.org/docs/)
- [Documentação do Node PostgreSQL](https://node-postgres.com/)
- [Documentação do Git](https://git-scm.com/doc)
- [10 Heurísticas de Usabilidade — Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [Diretrizes de Acessibilidade para Conteúdo Web — W3C](https://www.w3.org/WAI/standards-guidelines/wcag/)

## Status do projeto

Versão acadêmica funcional, em desenvolvimento e aprimoramento contínuo.

A atualização de 01/12/2026 ampliou a rastreabilidade das movimentações de estoque, preservando a estrutura relacional original e as funcionalidades de transferência e dispensação.

A atualização de 02/12/2026 introduziu melhorias na identidade visual, na usabilidade da autenticação e na portabilidade do sistema por meio da instalação automatizada.

## Progresso do desenvolvimento

- [x] Estruturação do banco de dados PostgreSQL.
- [x] Desenvolvimento da API REST.
- [x] Desenvolvimento do frontend.
- [x] Autenticação e controle de acesso.
- [x] Cadastro de medicamentos.
- [x] Cadastro de unidades de saúde.
- [x] Controle de estoque.
- [x] Transferências entre unidades.
- [x] Registro de dispensações.
- [x] Histórico de movimentações.
- [x] Classificação de entradas e saídas.
- [x] Rastreabilidade das movimentações.
- [x] Testes unitários e de integração da versão anterior.
- [x] Modernização da tela de login.
- [x] Animações leves com SVG e CSS.
- [x] Atualização do indicador de disponibilidade.
- [x] Ajuda contextual na autenticação.
- [x] Inicializador automático para Windows.
- [x] Teste de instalação limpa.
- [x] Teste de reinicialização.
- [x] Documentação da execução automatizada.
- [ ] Padronização dos campos de concentração dos medicamentos.
- [ ] Padronização das apresentações farmacêuticas.
- [ ] Ampliação das validações dos formulários.
- [ ] Aprimoramento geral das heurísticas de Nielsen.
- [ ] Avaliação formal de acessibilidade.
- [ ] Novos testes automatizados de regressão.
- [ ] Integração das novas melhorias à branch main.

## Limitações e melhorias futuras

- Controle de medicamentos por lote.
- Controle individualizado de datas de validade.
- Anexos fotográficos para ocorrências de estoque.
- Fluxos de aprovação por setor responsável.
- Controle de estoque em quarentena.
- Registro da confirmação de recebimento das transferências.
- Relatórios gerenciais avançados.
- Ampliação dos filtros e mecanismos de pesquisa.
- Padronização das unidades de medida farmacêuticas.
- Padronização das apresentações dos medicamentos.
- Ampliação da documentação integrada à interface.
- Aperfeiçoamento da acessibilidade.
- Disponibilização de ambiente conteinerizado com Docker.
- Implantação em ambiente remoto para demonstração.

Essas funcionalidades representam possibilidades de evolução e não fazem parte integralmente da implementação atual.

## Considerações acadêmicas

O FarmaNorte foi desenvolvido com finalidade educacional, aplicando conceitos de:

- Engenharia de Software.
- Programação Web.
- Banco de Dados.
- Modelagem de Sistemas.
- Arquitetura Cliente-Servidor.
- Desenvolvimento Frontend.
- Desenvolvimento Backend.
- APIs REST.
- Segurança da Informação.
- Interação Humano-Computador.
- Usabilidade e acessibilidade.
- Versionamento de código.
- Testes de Software.
- Automação de ambientes.

O sistema utiliza dados fictícios para demonstração e não está destinado ao uso clínico em produção sem avaliações adicionais de segurança, privacidade e conformidade.

---

## Autor

**Pedro Jhevison Menezes de Souza**

Graduando em Bacharelado em Sistemas de Informação.

**Universidade Federal do Amazonas — UFAM**

Instituto de Ciências Exatas e Tecnologia — ICET.

Itacoatiara — Amazonas.

GitHub: [pJhevison](https://github.com/pJhevison)

2026.