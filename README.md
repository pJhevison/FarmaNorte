<div align="center">

# FarmaNorte

### Sistema de Gestão Farmacêutica e Distribuição de Medicamentos

**Tecnologia a serviço da saúde na Amazônia.**

### Desenvolvido por Pedro Jhevison

**Universidade Federal do Amazonas — UFAM**  
Instituto de Ciências Exatas e Tecnologia — ICET  
Bacharelado em Sistemas de Informação

**Disciplinas: Engenharia de Software B e Desenvolvimento Web**

Itacoatiara — Amazonas | 2026

<br>

![Status](https://img.shields.io/badge/Status-Versão%20Funcional-059669?style=for-the-badge)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)

![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![UFAM](https://img.shields.io/badge/UFAM-ICET-164E63?style=flat-square)

<br>

[Sobre o projeto](#sobre-o-projeto) •
[Funcionalidades](#funcionalidades) •
[Execução rápida](#execução-rápida--windows) •
[Arquitetura](#arquitetura) •
[Versionamento](#versionamento) •
[Documentação](#documentação-técnica)

</div>

---

## Sobre o projeto

O **FarmaNorte** é uma aplicação web destinada à gestão farmacêutica, ao controle de estoque e à distribuição de medicamentos entre unidades de saúde, desenvolvida como projeto acadêmico da Universidade Federal do Amazonas.

O sistema reúne informações sobre medicamentos, unidades de saúde, estoques, movimentações, transferências e dispensações em uma única aplicação, permitindo acompanhar a disponibilidade dos recursos farmacêuticos e identificar os responsáveis pelas operações realizadas.

### Como surgiu a ideia?

> Por trás de cada medicamento armazenado, existe uma pessoa que pode precisar dele.

Viver na Amazônia é compreender que o acesso à saúde também depende da organização, da logística e da disponibilidade de recursos. As distâncias entre municípios, as particularidades geográficas da região e a distribuição de medicamentos tornam a gestão desses recursos uma questão que ultrapassa o controle administrativo.

O FarmaNorte nasceu da proposta de utilizar os conhecimentos adquiridos no curso de Sistemas de Informação para desenvolver uma aplicação voltada a essa realidade.

A ideia foi construir, desde o início, um sistema que não se limitasse ao cadastro de medicamentos, mas que permitisse acompanhar sua trajetória, desde a entrada no estoque até a dispensação ao paciente.

Cada movimentação registrada representa uma informação que pode auxiliar na tomada de decisões. Cada transferência representa a possibilidade de redistribuir recursos entre unidades. Cada alerta de estoque representa uma oportunidade de identificar uma necessidade antes que ela se transforme em uma falta.

Mais do que desenvolver uma aplicação para cumprir uma atividade acadêmica, este projeto representa minha intenção de aproximar a tecnologia das necessidades da população amazônica.

Como estudante de Sistemas de Informação, encontrei no FarmaNorte uma oportunidade de transformar os conhecimentos de programação, banco de dados, engenharia de software e logística em uma aplicação direcionada a um problema concreto.

### Contextualização dos dados

A modelagem do FarmaNorte considera situações reais da gestão farmacêutica, utilizando nomenclaturas de medicamentos, concentrações, apresentações farmacêuticas e estruturas de cadastro compatíveis com o contexto das unidades de saúde.

O sistema permite cadastrar informações reais de medicamentos e unidades de saúde. Entretanto, o ambiente de demonstração distribuído neste repositório utiliza registros fictícios, sem exposição de dados pessoais de pacientes, prontuários ou receitas médicas reais.

O FarmaNorte é um protótipo acadêmico e não possui vínculo oficial com o Sistema Único de Saúde (SUS), tampouco substitui seus sistemas de assistência farmacêutica.

---

## Identificação acadêmica

| Informação | Descrição |
|:---|:---|
| **Projeto** | FarmaNorte |
| **Autor** | Pedro Jhevison |
| **Instituição** | Universidade Federal do Amazonas — UFAM |
| **Unidade acadêmica** | Instituto de Ciências Exatas e Tecnologia — ICET |
| **Curso** | Bacharelado em Sistemas de Informação |
| **Disciplinas** | Engenharia de Software B e Desenvolvimento Web |
| **Modalidade** | Desenvolvimento individual |
| **Local** | Itacoatiara, Amazonas |
| **Ano** | 2026 |

---

## Objetivos

### Objetivo geral

Desenvolver uma aplicação web para auxiliar no controle de estoque, na distribuição e na rastreabilidade de medicamentos entre unidades de saúde.

### Objetivos específicos

- Centralizar os cadastros de medicamentos e unidades de saúde.
- Controlar a disponibilidade de medicamentos por unidade.
- Registrar entradas e saídas de estoque.
- Identificar os motivos e responsáveis pelas movimentações.
- Permitir transferências entre unidades de saúde.
- Registrar dispensações acompanhadas de receitas médicas.
- Identificar estoques que atingiram seus limites mínimos.
- Restringir operações conforme as permissões de cada usuário.
- Preservar a integridade dos registros por meio de validações e transações.
- Facilitar a instalação e a utilização da aplicação.

---

## Funcionalidades

| Módulo | Descrição |
|:---|:---|
| Autenticação | Acesso mediante e-mail e senha, com gerenciamento de sessões. |
| Dashboard | Indicadores de medicamentos, unidades, estoques e operações. |
| Medicamentos | Cadastro, consulta, edição, inativação e exclusão quando permitida. |
| Unidades de saúde | Gerenciamento das unidades cadastradas. |
| Estoque | Consulta de saldos e configuração de limites mínimos. |
| Movimentações | Registro de entradas e saídas classificadas por motivo. |
| Transferências | Distribuição de medicamentos entre unidades de saúde. |
| Dispensações | Registro da entrega de medicamentos com receita anexada. |
| Histórico | Rastreabilidade das operações e identificação dos responsáveis. |
| Usuários | Administração de contas, perfis e permissões. |
| Disponibilidade | Verificação da comunicação com a API e o banco de dados. |
| Instalação | Configuração automatizada do ambiente local no Windows. |

### Fluxo operacional

```mermaid
flowchart LR
    A[Cadastro de medicamentos] --> C[Controle de estoque]
    B[Cadastro de unidades] --> C
    C --> D[Entradas e saídas]
    C --> E[Transferências]
    C --> F[Dispensações]
    D --> G[Histórico de movimentações]
    E --> G
    F --> G
    C --> H[Dashboard e alertas]
```

---

## Perfis de acesso

O FarmaNorte utiliza controle de acesso baseado em perfis, conhecido como **Role-Based Access Control — RBAC**.

As permissões são verificadas no backend, independentemente dos controles apresentados na interface.

### Administrador

Responsável pelo gerenciamento geral do sistema.

Possui acesso às operações administrativas, farmacêuticas e de gestão, incluindo a criação, consulta, edição, inativação e exclusão de contas de usuários, respeitando as restrições implementadas.

### Gestor

Responsável pelo gerenciamento dos medicamentos, unidades de saúde, estoques, movimentações e transferências.

### Farmacêutico

Responsável pela consulta das informações farmacêuticas e pelo registro das dispensações, incluindo o armazenamento e a consulta das receitas anexadas.

### Matriz de permissões

| Funcionalidade | Administrador | Gestor | Farmacêutico |
|:---|:---:|:---:|:---:|
| Autenticar-se | ✓ | ✓ | ✓ |
| Consultar dashboard | ✓ | ✓ | ✓ |
| Consultar medicamentos | ✓ | ✓ | ✓ |
| Gerenciar medicamentos | ✓ | ✓ | — |
| Consultar unidades | ✓ | ✓ | ✓ |
| Gerenciar unidades | ✓ | ✓ | — |
| Consultar estoques | ✓ | ✓ | ✓ |
| Definir estoque mínimo | ✓ | ✓ | — |
| Registrar movimentações | ✓ | ✓ | — |
| Consultar transferências | ✓ | ✓ | ✓ |
| Registrar transferências | ✓ | ✓ | — |
| Consultar dispensações | ✓ | — | ✓ |
| Registrar dispensações | ✓ | — | ✓ |
| Baixar receitas | ✓ | — | ✓ |
| Consultar histórico | ✓ | ✓ | ✓ |
| Cadastrar usuários | ✓ | — | — |
| Editar usuários e perfis | ✓ | — | — |
| Excluir usuários | ✓ | — | — |

### Gerenciamento de usuários

O cadastro de novos usuários é uma responsabilidade exclusiva do administrador.

A restrição é aplicada nas rotas da API por meio do middleware de autorização, localizado em `backend/middlewares/auth.js`.

As operações de gerenciamento são implementadas em `backend/controllers/users.js`.

```mermaid
sequenceDiagram
    actor U as Usuário autenticado
    participant API as API REST
    participant A as Autorização
    participant C as Controller de usuários
    participant DB as PostgreSQL

    U->>API: POST /api/usuarios
    API->>A: Verificar perfil

    alt Perfil administrador
        A->>C: Autorizar operação
        C->>C: Validar dados e gerar hash da senha
        C->>DB: Inserir usuário
        DB-->>C: Registro cadastrado
        C-->>API: Dados públicos do usuário
        API-->>U: HTTP 201
    else Outro perfil autenticado
        A-->>API: Acesso negado
        API-->>U: HTTP 403
    end
```

---

## Regras de negócio

O sistema aplica restrições para controlar as operações e preservar a consistência dos dados.

| Regra | Descrição |
|:---|:---|
| RN01 | O e-mail de cada usuário deve ser único. |
| RN02 | As contas devem possuir um dos três perfis autorizados. |
| RN03 | As senhas cadastradas devem possuir entre 10 e 128 caracteres. |
| RN04 | As quantidades movimentadas devem ser números inteiros positivos. |
| RN05 | O saldo de estoque não pode ficar negativo. |
| RN06 | O estoque mínimo deve ser um número inteiro maior ou igual a zero. |
| RN07 | Um estoque entra em alerta quando sua quantidade é menor ou igual ao mínimo configurado. |
| RN08 | As operações de estoque exigem unidades e medicamentos existentes e ativos. |
| RN09 | As movimentações são classificadas como entrada ou saída. |
| RN10 | O motivo informado deve ser compatível com o tipo da movimentação manual. |
| RN11 | A contraparte é obrigatória nas movimentações manuais, exceto em ajustes de inventário. |
| RN12 | Toda movimentação manual exige justificativa. |
| RN13 | As unidades de origem e destino de uma transferência devem ser diferentes. |
| RN14 | A dispensação exige receita em PDF, PNG ou JPEG, com tamanho máximo de 5 MB. |
| RN15 | As movimentações, transferências e dispensações identificam o usuário responsável. |
| RN16 | O histórico das operações não pode ser editado ou excluído pela interface ou API. |
| RN17 | Registros referenciados por outras tabelas não podem ser excluídos. |
| RN18 | As concentrações farmacêuticas devem respeitar o formato e as unidades permitidas. |
| RN19 | As apresentações farmacêuticas devem pertencer à lista definida pelo sistema. |
| RN20 | O administrador não pode excluir, desativar ou retirar o perfil administrativo da própria conta. |
| RN21 | As sessões possuem validade de oito horas e estão sujeitas aos mecanismos de revogação implementados. |
| RN22 | Uma movimentação pode estar vinculada a uma transferência ou dispensação, mas não a ambas simultaneamente. |
| RN23 | Existe um único registro de estoque para cada par unidade e medicamento. |
| RN24 | Os campos obrigatórios dos cadastros devem respeitar as validações e limites definidos. |
| RN25 | Somente o administrador pode gerenciar as contas de usuários. |

As regras são aplicadas conforme suas respectivas responsabilidades no frontend, backend e banco de dados.

---

## Classificação das movimentações

As movimentações manuais possuem classificação, justificativa e informações complementares que permitem identificar o contexto das operações.

### Entradas

| Motivo | Informação complementar |
|:---|:---|
| Recebimento de fornecedor | Fornecedor ou origem do medicamento |
| Ajuste de inventário | Justificativa da diferença identificada |

### Saídas

| Motivo | Informação complementar |
|:---|:---|
| Vencimento | Destino responsável pelo descarte |
| Avaria | Local de segregação ou setor responsável |
| Perda | Local da ocorrência |
| Devolução ao fornecedor | Fornecedor destinatário |
| Recolhimento para análise | Setor responsável pela análise |
| Consumo interno | Departamento destinatário |
| Ajuste de inventário | Justificativa da diferença identificada |

Todas as movimentações manuais exigem justificativa.

A informação complementar é obrigatória, exceto nos ajustes de inventário.

As transferências e dispensações são realizadas em módulos próprios e produzem registros automáticos no histórico.

As classificações não representam um fluxo completo de descarte, quarentena ou análise farmacêutica.

---

## Interface e experiência do usuário

A interface foi desenvolvida para organizar as informações farmacêuticas em módulos, mantendo a identidade visual do sistema e a consistência entre as telas.

### Características da aplicação

- Dashboard com indicadores gerenciais.
- Menu lateral organizado por funcionalidades.
- Exibição de módulos conforme o perfil autenticado.
- Tabelas com mecanismos de pesquisa.
- Formulários de cadastro e edição.
- Indicadores visuais de situação do estoque.
- Mensagens de erro, confirmação e validação.
- Layout responsivo.

### Identidade visual

A tela de autenticação utiliza elementos relacionados à saúde, à tecnologia e à logística farmacêutica.

Entre os recursos implementados estão:

- Ilustrações em SVG.
- Cápsula animada.
- Elementos moleculares.
- Animações orbitais.
- Indicador de disponibilidade do sistema.
- Controle de exibição da senha.
- Ajuda contextual para autenticação.
- Controle para pausar e retomar animações.

As animações utilizam CSS e SVG, sem dependência de bibliotecas externas de animação ou renderização tridimensional.

### Acessibilidade

A interface contempla recursos como identificação dos campos, indicadores de foco, navegação por teclado nos controles nativos, mensagens de estado e respeito à preferência de redução de movimento.

O desenvolvimento considera as heurísticas de usabilidade de Jakob Nielsen.

A avaliação formal de conformidade com padrões de acessibilidade permanece como uma etapa futura do projeto.

---

## Tecnologias utilizadas

<div align="center">

| Frontend | Backend | Banco de dados | Desenvolvimento |
|:---:|:---:|:---:|:---:|
| ![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) | ![Node](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) | ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) | ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) | ![SQL](https://img.shields.io/badge/SQL-336791?style=flat-square&logoColor=white) | ![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white) |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | Node PostgreSQL | Transações | ![VSCode](https://img.shields.io/badge/VS%20Code-007ACC?style=flat-square&logo=visualstudiocode&logoColor=white) |
| ![HTML](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | Dotenv | Restrições SQL | NPM |
| ![CSS](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | CORS | Índices | Batch Script |

</div>

---

## Arquitetura

O FarmaNorte utiliza uma arquitetura cliente-servidor, com separação entre a camada de apresentação, o processamento das requisições e a persistência dos dados.

O backend está organizado em rotas, middlewares, controllers e services, com acesso ao PostgreSQL por meio de um pool de conexões compartilhado.

```mermaid
flowchart TD
    U[Usuário] --> F[Frontend React e Vite]

    F <-->|HTTP / JSON| R[Rotas da API REST]

    subgraph Backend[Node.js e Express]
        R --> M[Middlewares]
        M --> C[Controllers]
        C --> S[Services]
        C --> P[Pool de conexões]
        S --> P
        S --> A[Armazenamento de receitas]
    end

    P <--> DB[(PostgreSQL)]
```

### Camada de apresentação

Responsável pela interface, interação com o usuário, validação inicial dos formulários e comunicação com a API.

### Camada de aplicação

Responsável pelo processamento das requisições, autenticação, autorização, validação das informações e execução das regras de negócio.

### Camada de persistência

Responsável pelo armazenamento das informações, relacionamentos, transações e restrições de integridade.

### Padrões de projeto

O projeto utiliza um pool de conexões compartilhado entre os módulos do backend, centralizado no arquivo `backend/config/db.js`.

Esse mecanismo apresenta uma característica do padrão criacional **Singleton**, por disponibilizar uma instância compartilhada do pool dentro do processo Node.js, utilizando o cache de módulos CommonJS.

A implementação atual não utiliza uma classe Singleton tradicional.

A aplicação orientada a objetos desse padrão é apresentada como proposta de evolução na documentação de Engenharia de Software.

---

## Modelo de dados

O banco de dados PostgreSQL possui sete tabelas principais.

| Tabela | Responsabilidade |
|:---|:---|
| `usuarios` | Contas, credenciais e perfis de acesso. |
| `medicamentos` | Catálogo de medicamentos. |
| `unidades_saude` | Cadastro das unidades de saúde. |
| `estoques` | Saldos de medicamentos por unidade. |
| `movimentacoes` | Histórico das entradas e saídas. |
| `transferencias` | Distribuição entre unidades de saúde. |
| `dispensacoes` | Entregas de medicamentos e referências aos anexos. |

### Estrutura relacional

```mermaid
erDiagram
    USUARIOS ||--o{ MOVIMENTACOES : realiza
    USUARIOS ||--o{ TRANSFERENCIAS : registra
    USUARIOS ||--o{ DISPENSACOES : registra

    MEDICAMENTOS ||--o{ ESTOQUES : possui
    UNIDADES_SAUDE ||--o{ ESTOQUES : armazena

    ESTOQUES ||--o{ MOVIMENTACOES : registra

    MEDICAMENTOS ||--o{ TRANSFERENCIAS : envolve
    MEDICAMENTOS ||--o{ DISPENSACOES : envolve

    UNIDADES_SAUDE ||--o{ TRANSFERENCIAS : origem
    UNIDADES_SAUDE ||--o{ TRANSFERENCIAS : destino
    UNIDADES_SAUDE ||--o{ DISPENSACOES : realiza

    TRANSFERENCIAS o|--o{ MOVIMENTACOES : gera
    DISPENSACOES o|--o{ MOVIMENTACOES : gera
```

A tabela `estoques` utiliza uma chave primária composta pelos identificadores da unidade de saúde e do medicamento.

As operações que envolvem alterações de saldo e registros relacionados utilizam transações do PostgreSQL.

Uma transferência concluída gera duas movimentações: uma saída na origem e uma entrada no destino.

Uma dispensação concluída gera uma movimentação de saída.

---

## Execução rápida — Windows

O FarmaNorte possui um inicializador automático para preparar o ambiente e iniciar a aplicação.

> [!TIP]
> Esta é a maneira recomendada para professores, avaliadores e usuários que desejam executar o projeto sem configurar manualmente as tabelas e permissões do PostgreSQL.

### Pré-requisitos

| Tecnologia | Requisito |
|:---|:---|
| Git | Instalado |
| Node.js | Versão 22.12 ou superior |
| NPM | Instalado com o Node.js |
| PostgreSQL | Instalado e em execução |
| Porta do PostgreSQL | 5432 |
| Usuário administrativo | postgres |
| Internet | Necessária para instalação inicial das dependências |

Downloads oficiais:

- [Git](https://git-scm.com/downloads)
- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/download/)

### 1. Clonar o repositório

```bash
git clone https://github.com/pJhevison/FarmaNorte.git
cd FarmaNorte
```

### 2. Iniciar o sistema

Clique duas vezes no arquivo `iniciar.bat`, localizado na raiz do projeto.

Alternativamente, execute pelo PowerShell:

```powershell
.\iniciar.bat
```

Na primeira execução, informe a senha do usuário administrativo `postgres` do seu computador, quando solicitada.

### 3. Configuração automática

O inicializador realiza as seguintes operações:

```mermaid
flowchart TD
    A[Executar iniciar.bat] --> B[Verificar ambiente]
    B --> C[Instalar dependências]
    C --> D[Configurar PostgreSQL]
    D --> E[Criar ambiente de demonstração]
    E --> F[Gerar credenciais e arquivo .env]
    F --> G[Iniciar backend]
    G --> H[Iniciar frontend]
    H --> I[Verificar disponibilidade]
    I --> J[Abrir navegador]
```

O ambiente automatizado utiliza:

- Banco de dados: `farmanorte_demo`
- Usuário do banco: `farmanorte_demo_app`

Não é necessário criar manualmente as tabelas ou acessar o pgAdmin durante uma instalação automatizada bem-sucedida.

### 4. Acessar a aplicação

| Serviço | Endereço |
|:---|:---|
| Frontend | http://localhost:5173 |
| Backend | http://127.0.0.1:3000/api |
| Verificação de disponibilidade | http://127.0.0.1:3000/api/health |

### Credenciais iniciais

**E-mail:**

```text
admin@farmanorte.test
```

**Senha:**

A senha é gerada automaticamente durante a primeira instalação e apresentada no terminal.

A senha inicial também pode ser consultada na variável `DEMO_ADMIN_PASSWORD`, localizada no arquivo:

```text
backend/.env
```

Essa variável representa a senha inicial, desde que ela não tenha sido alterada posteriormente.

> [!IMPORTANT]
> Cada instalação possui suas próprias credenciais. Não compartilhe o arquivo `.env` nem suas senhas no GitHub.

### Execuções posteriores

Para iniciar novamente o sistema:

```powershell
.\iniciar.bat
```

O inicializador identifica as configurações existentes e evita a recriação desnecessária do ambiente.

### Encerrar a aplicação

No terminal do inicializador, pressione:

```text
Ctrl + C
```

Caso o Windows solicite confirmação, digite `S` e pressione Enter.

O PostgreSQL pode permanecer em execução.

---

## Instalação manual

<details>
<summary><strong>Expandir instruções de configuração manual</strong></summary>

<br>

Esta modalidade permite configurar individualmente o banco de dados, o backend e o frontend.

### 1. Clonar o projeto

```bash
git clone https://github.com/pJhevison/FarmaNorte.git
cd FarmaNorte
```

Para trabalhar na branch de desenvolvimento:

```bash
git switch develop
```

### 2. Criar o usuário do PostgreSQL

```bash
createuser -h 127.0.0.1 -U postgres -P --no-superuser --no-createdb --no-createrole farmanorte_app
```

### 3. Criar o banco de dados

```bash
createdb -h 127.0.0.1 -U postgres farmanorte
```

### 4. Executar a estrutura SQL

```bash
psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/schema.sql
```

### 5. Configurar permissões

```bash
psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/permissions.sql
```

### 6. Configurar o backend

```bash
cd backend
npm ci
```

No PowerShell, copie o arquivo de exemplo:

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

### 7. Criar os registros de demonstração

```bash
npm run seed:demo
```

O procedimento cria o administrador e os registros fictícios necessários para demonstração.

Contas existentes não têm suas senhas redefinidas automaticamente.

### 8. Iniciar o backend

```bash
npm run dev
```

Alternativamente:

```bash
npm start
```

### 9. Iniciar o frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm ci
npm run dev
```

Acesse:

http://localhost:5173

</details>

---

## Atualização de bancos existentes

<details>
<summary><strong>Expandir instruções de migração e backup</strong></summary>

<br>

Para bancos criados antes da atualização de 01/12/2026, recomenda-se realizar um backup antes de executar a migração das movimentações.

### Realizar backup

```bash
pg_dump -h 127.0.0.1 -U postgres -d farmanorte -F c -f farmanorte_backup.backup
```

Armazene o arquivo em um local seguro, fora do repositório Git.

### Executar migração

```bash
psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/upgrade_movimentacoes.sql
```

A migração adiciona os seguintes campos à tabela `movimentacoes`:

| Campo | Tipo |
|:---|:---|
| `motivo` | VARCHAR(40) |
| `contraparte` | VARCHAR(150) |

Os campos permitem valores nulos para manter a compatibilidade com registros anteriores, transferências e dispensações.

A obrigatoriedade das informações nas novas movimentações manuais é verificada pelo backend.

Caso esteja utilizando o ambiente automatizado, considere o banco `farmanorte_demo` nos procedimentos administrativos.

</details>

---

## Estrutura do projeto

```text
FarmaNorte/
│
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
│   │   ├── core.test.js
│   │   └── medication.test.js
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
│   │   ├── pages/
│   │   ├── styles/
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

### Responsabilidades dos diretórios

| Diretório | Responsabilidade |
|:---|:---|
| `backend/config` | Configuração do banco e gerenciamento das conexões. |
| `backend/controllers` | Processamento das requisições. |
| `backend/middlewares` | Autenticação, autorização e tratamento de erros. |
| `backend/routes` | Definição das rotas da API. |
| `backend/services` | Validações e operações reutilizáveis. |
| `backend/tests` | Testes unitários. |
| `database` | Estrutura, permissões e migrações SQL. |
| `frontend/src/components` | Componentes da interface. |
| `frontend/src/pages` | Páginas e módulos do sistema. |
| `frontend/src/styles` | Folhas de estilo. |
| `Docs` | Documentação técnica. |
| `scripts` | Automação do ambiente local. |

---

## API REST

**URL base:**

```text
http://127.0.0.1:3000/api
```

### Autenticação

| Método | Endpoint | Finalidade |
|:---:|:---|:---|
| `GET` | `/health` | Verificar disponibilidade |
| `POST` | `/auth/login` | Autenticar usuário |
| `GET` | `/auth/me` | Consultar sessão |
| `POST` | `/auth/logout` | Encerrar sessão |

### Medicamentos

| Método | Endpoint | Finalidade |
|:---:|:---|:---|
| `GET` | `/medicamentos` | Listar medicamentos |
| `GET` | `/medicamentos/:id` | Consultar medicamento |
| `POST` | `/medicamentos` | Cadastrar medicamento |
| `PUT` | `/medicamentos/:id` | Atualizar medicamento |
| `DELETE` | `/medicamentos/:id` | Excluir medicamento |

### Unidades de saúde

| Método | Endpoint | Finalidade |
|:---:|:---|:---|
| `GET` | `/unidades` | Listar unidades |
| `GET` | `/unidades/:id` | Consultar unidade |
| `POST` | `/unidades` | Cadastrar unidade |
| `PUT` | `/unidades/:id` | Atualizar unidade |
| `DELETE` | `/unidades/:id` | Excluir unidade |

### Estoques e operações

| Método | Endpoint | Finalidade |
|:---:|:---|:---|
| `GET` | `/dashboard` | Consultar indicadores |
| `GET` | `/estoques` | Consultar estoques |
| `PUT` | `/estoques/:unidade/:medicamento` | Definir estoque mínimo |
| `GET` | `/movimentacoes` | Consultar histórico |
| `POST` | `/movimentacoes` | Registrar movimentação |
| `GET` | `/transferencias` | Consultar transferências |
| `POST` | `/transferencias` | Registrar transferência |
| `GET` | `/dispensacoes` | Consultar dispensações |
| `POST` | `/dispensacoes` | Registrar dispensação |
| `GET` | `/dispensacoes/:id/receita` | Baixar receita |

### Administração de usuários

Todas as rotas deste módulo são restritas ao administrador.

| Método | Endpoint | Finalidade |
|:---:|:---|:---|
| `GET` | `/usuarios` | Listar usuários |
| `GET` | `/usuarios/:id` | Consultar usuário |
| `POST` | `/usuarios` | Cadastrar usuário |
| `PUT` | `/usuarios/:id` | Atualizar usuário |
| `DELETE` | `/usuarios/:id` | Excluir usuário |

As rotas protegidas exigem autenticação por token e autorização conforme o perfil.

Consulte a [documentação da API REST](Docs/API.md) para informações complementares.

---

## Segurança e integridade

O FarmaNorte implementa mecanismos de autenticação, autorização e validação destinados à proteção das informações e à consistência das operações.

| Mecanismo | Implementação |
|:---|:---|
| Armazenamento de senhas | Hash scrypt com salt |
| Autenticação | Token opaco de sessão |
| Autorização | Controle de acesso baseado em perfis |
| Sessões | Validade de oito horas |
| Tentativas de login | Limitação por endereço IP |
| Consultas SQL | Parâmetros nas consultas |
| Operações de estoque | Transações com COMMIT e ROLLBACK |
| Integridade relacional | Chaves primárias, estrangeiras e restrições CHECK |
| Receitas | Validação de tipo, tamanho e assinatura do arquivo |
| Credenciais | Variáveis de ambiente |
| Banco de dados | Usuário da aplicação sem privilégios de superusuário |

### Proteção de arquivos locais

Os seguintes arquivos não devem ser publicados no repositório:

- Arquivos `.env`.
- Credenciais de acesso.
- Diretórios `node_modules`.
- Receitas médicas.
- Backups do banco de dados.
- Arquivos temporários.
- Logs locais.
- Arquivos gerados durante a compilação.

O arquivo `.gitignore` reduz o risco de versionamento acidental desses elementos.

> [!CAUTION]
> O FarmaNorte é uma aplicação acadêmica executada em ambiente local. Sua utilização em ambiente clínico real exige avaliações adicionais de segurança, privacidade, conformidade e proteção de dados pessoais.

---

## Engenharia de Software

O desenvolvimento do FarmaNorte contempla atividades de levantamento de requisitos, modelagem, implementação, testes e versionamento.

### Documentação do sistema

A documentação acadêmica reúne:

- Descrição geral do sistema.
- Descrição dos usuários.
- 19 requisitos funcionais.
- 20 requisitos não funcionais, incluindo requisitos propostos.
- 25 regras de negócio.
- 16 casos de uso especificados.
- Diagramas UML de casos de uso.
- Diagramas UML de sequência.
- Diagramas UML de atividades.
- Diagrama de classes conceitual.
- Modelagem das responsabilidades dos usuários.
- Arquitetura de software.
- Estudo de padrões de projeto.
- Prototipação das interfaces.
- Matriz de rastreabilidade.
- Histórico de versionamento.

Os modelos foram elaborados a partir da implementação existente, considerando a correspondência entre código-fonte, banco de dados, requisitos e comportamento da aplicação.

---

## Versionamento

O desenvolvimento utiliza Git e GitHub para registrar alterações, organizar versões e acompanhar a evolução das funcionalidades.

### Estratégia de branches

| Branch | Responsabilidade |
|:---|:---|
| [`main`](https://github.com/pJhevison/FarmaNorte/tree/main) | Versão principal integrada |
| [`develop`](https://github.com/pJhevison/FarmaNorte/tree/develop) | Desenvolvimento e validação das alterações |

O fluxo adotado utiliza a branch `develop` para implementação de funcionalidades e integração posterior à `main`.

```mermaid
gitGraph
    commit id: "Versão inicial"
    branch develop
    checkout develop
    commit id: "Banco de dados"
    commit id: "API REST"
    commit id: "Frontend"
    commit id: "Testes"
    checkout main
    merge develop id: "Versão funcional"
    checkout develop
    commit id: "Rastreabilidade"
    commit id: "Validação"
    checkout main
    merge develop id: "Atualização"
    checkout develop
    commit id: "Interface"
    commit id: "Automação"
    commit id: "Padronização"
    checkout main
    merge develop id: "Integração"
```

*Representação simplificada do fluxo de desenvolvimento adotado. O histórico completo está disponível no GitHub.*

### Convenção de commits

O projeto utiliza mensagens de commit inspiradas no padrão Conventional Commits.

| Prefixo | Finalidade |
|:---|:---|
| `feat` | Implementação de funcionalidades |
| `fix` | Correção de erros |
| `docs` | Atualização da documentação |
| `style` | Alterações de apresentação ou formatação |
| `refactor` | Reestruturação do código |
| `test` | Criação ou atualização de testes |
| `chore` | Atividades de manutenção |
| `merge` | Integração de alterações |

Exemplo:

```text
feat(backend): implementa classificacao e validacao das movimentacoes
```

Os commits de funcionalidades são registrados com o prefixo `feat`. Isso não implica a existência de branches independentes `feature/*`.

### Features desenvolvidas

| Feature | Implementação |
|:---|:---|
| FT01 | Estrutura relacional e conexão com PostgreSQL |
| FT02 | API REST, autenticação, CRUD e operações farmacêuticas |
| FT03 | Dashboard e integração dos módulos do frontend |
| FT04 | Classificação e rastreabilidade das movimentações |
| FT05 | Modernização da interface de autenticação |
| FT06 | Instalação e inicialização automatizada no Windows |
| FT07 | Padronização de concentrações e apresentações farmacêuticas |

### Histórico de desenvolvimento

#### 30/11/2026 — Versão funcional

- Estruturação do banco de dados.
- Implementação da API REST.
- Desenvolvimento dos módulos da interface.
- Integração entre frontend e backend.
- Implementação das operações farmacêuticas.
- Testes e documentação técnica.

#### 01/12/2026 — Rastreabilidade

| Commit | Alteração |
|:---|:---|
| [`6c670d6`](https://github.com/pJhevison/FarmaNorte/commit/6c670d6) | Campos de rastreabilidade no banco de dados |
| [`c27a250`](https://github.com/pJhevison/FarmaNorte/commit/c27a250) | Classificação e validação no backend |
| [`a10106f`](https://github.com/pJhevison/FarmaNorte/commit/a10106f) | Formulários e rastreabilidade no frontend |
| [`77c2e0e`](https://github.com/pJhevison/FarmaNorte/commit/77c2e0e) | Testes das movimentações e integridade |
| [`e2c30a0`](https://github.com/pJhevison/FarmaNorte/commit/e2c30a0) | Atualização da documentação |
| [`a3f7a34`](https://github.com/pJhevison/FarmaNorte/commit/a3f7a34) | Integração das melhorias |

#### 02/12/2026 — Interface, automação e padronização

| Commit | Alteração |
|:---|:---|
| [`64e2d73`](https://github.com/pJhevison/FarmaNorte/commit/64e2d73) | Atualização da tela de login |
| [`1ec6561`](https://github.com/pJhevison/FarmaNorte/commit/1ec6561) | Inicializador automático para Windows |
| [`984bd57`](https://github.com/pJhevison/FarmaNorte/commit/984bd57) | Padronização farmacêutica no backend |
| [`f68e425`](https://github.com/pJhevison/FarmaNorte/commit/f68e425) | Padronização dos campos no frontend |
| [`c6f8b61`](https://github.com/pJhevison/FarmaNorte/commit/c6f8b61) | Testes de concentrações e apresentações |
| [`517f33e`](https://github.com/pJhevison/FarmaNorte/commit/517f33e) | Integração das alterações à main |

As alterações de 02/12/2026 representam a continuidade do desenvolvimento após o prazo acadêmico originalmente informado.

### Consultar o histórico

```bash
git log --all --graph --oneline --decorate
```

### Consultar branches

```bash
git branch -a
```

### Consultar commits de funcionalidades

```bash
git log --all --oneline --grep="^feat"
```

### Acompanhar pelo GitHub

<div align="center">

[![Branches](https://img.shields.io/badge/Consultar-Branches-2563EB?style=for-the-badge&logo=git&logoColor=white)](https://github.com/pJhevison/FarmaNorte/branches)

[![Commits](https://img.shields.io/badge/Consultar-Commits-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pJhevison/FarmaNorte/commits/main/)

[![Pull Requests](https://img.shields.io/badge/Consultar-Pull%20Requests-059669?style=for-the-badge&logo=github&logoColor=white)](https://github.com/pJhevison/FarmaNorte/pulls?q=is%3Apr)

</div>

---

## Testes automatizados

Os testes verificam as validações dos serviços e o comportamento das operações integradas.

### Testes unitários

Na pasta `backend`:

```bash
npm test
```

### Testes de integração

Com a API em execução e utilizando um banco de demonstração:

```bash
npm run test:integration
```

O script de integração cria registros fictícios e executa operações que alteram os dados do ambiente utilizado.

### Histórico dos resultados

| Data | Testes unitários | Resultado |
|:---|:---:|:---:|
| 30/11/2026 | 4 | 4 aprovados |
| 01/12/2026 | 5 | 5 aprovados |
| 02/12/2026 | 9 | 9 aprovados |

### Última verificação dos testes unitários

<div align="center">

![Testes](https://img.shields.io/badge/Testes%20unitários-9%2F9%20aprovados-059669?style=for-the-badge)

![Falhas](https://img.shields.io/badge/Falhas-0-059669?style=for-the-badge)

</div>

Os testes unitários contemplam:

| Teste | Comportamento |
|:---:|:---|
| 01 | Validação de quantidades inteiras e positivas |
| 02 | Normalização de e-mail e validação de perfil |
| 03 | Geração e verificação do hash de senhas |
| 04 | Validação da assinatura dos anexos |
| 05 | Classificação e justificativa das movimentações |
| 06 | Normalização de concentrações simples |
| 07 | Validação de concentrações combinadas |
| 08 | Rejeição de concentrações inválidas |
| 09 | Validação de apresentações farmacêuticas |

### Integração

O teste de integração registrado em 01/12/2026 apresentou 13 etapas aprovadas, contemplando:

- Autenticação e acesso protegido.
- CRUD de medicamentos e cadastro de unidades.
- Controle de permissões.
- Recusa de movimentações inválidas.
- Entrada classificada.
- Saída classificada.
- Bloqueio de saldo insuficiente.
- Ajuste de inventário.
- Transferência entre unidades.
- Dispensação e download de receitas.
- Conferência dos saldos.
- Histórico e rastreabilidade.
- Dashboard e encerramento da sessão.

Esses resultados correspondem aos registros das execuções anteriores e não representam uma certificação de todas as funcionalidades ou versões futuras.

### Testes manuais

A atualização de 02/12/2026 também registrou verificações manuais relacionadas à interface de autenticação e à instalação automatizada em ambiente Windows.

A avaliação formal de acessibilidade, os testes de carga e a ampliação dos testes de regressão permanecem previstos para etapas futuras.

---

## Build do frontend

Na pasta `frontend`:

```bash
npm run build
```

Os arquivos compilados serão disponibilizados na pasta `dist`.

Para visualizar a versão compilada:

```bash
npm run preview
```

O backend deve permanecer em execução para que as funcionalidades dependentes da API estejam disponíveis.

---

## Progresso do desenvolvimento

### Funcionalidades implementadas

- [x] Estrutura relacional PostgreSQL.
- [x] API REST.
- [x] Frontend React.
- [x] Autenticação e autorização.
- [x] Gerenciamento de usuários.
- [x] Cadastro de medicamentos.
- [x] Cadastro de unidades de saúde.
- [x] Controle de estoque.
- [x] Definição de estoque mínimo.
- [x] Dashboard gerencial.
- [x] Entradas e saídas de medicamentos.
- [x] Classificação das movimentações.
- [x] Rastreabilidade das operações.
- [x] Transferências entre unidades.
- [x] Dispensações com receitas anexadas.
- [x] Modernização da tela de login.
- [x] Interface responsiva.
- [x] Controle de animações.
- [x] Instalação automatizada no Windows.
- [x] Padronização das concentrações farmacêuticas.
- [x] Padronização das apresentações farmacêuticas.
- [x] Testes unitários.
- [x] Documentação técnica.
- [x] Integração das melhorias à branch main.

### Melhorias futuras

- [ ] Controle de medicamentos por lote.
- [ ] Controle individualizado de datas de validade.
- [ ] Relatórios gerenciais avançados.
- [ ] Registro de confirmação de recebimento das transferências.
- [ ] Controle de estoque em quarentena.
- [ ] Fluxos de aprovação por setor responsável.
- [ ] Anexos fotográficos para ocorrências.
- [ ] Ampliação das funcionalidades de pesquisa.
- [ ] Avaliação formal de acessibilidade.
- [ ] Testes automatizados de interface.
- [ ] Testes de carga e concorrência.
- [ ] Persistência das sessões.
- [ ] Comunicação por HTTPS.
- [ ] Conteinerização com Docker.
- [ ] Implantação em ambiente remoto de demonstração.

Os itens pendentes representam propostas de evolução e não integram a versão funcional atual.

---

## Solução de problemas

<details>
<summary><strong>Consultar problemas frequentes de instalação</strong></summary>

<br>

| Problema | Orientação |
|:---|:---|
| Node.js não encontrado | Instalar uma versão compatível |
| PostgreSQL indisponível | Verificar se o serviço está em execução |
| Falha de autenticação no PostgreSQL | Conferir a senha administrativa |
| Porta 3000 ocupada | Encerrar a instância anterior do backend |
| Porta 5173 ocupada | Encerrar a instância anterior do frontend |
| Falha na instalação de dependências | Verificar a conexão com a internet |
| Banco existente sem arquivo `.env` | Recuperar a configuração anterior |
| Estrutura do banco desatualizada | Realizar backup e executar a migração correspondente |
| Sistema indisponível | Verificar a rota `/api/health` |
| Credenciais iniciais não localizadas | Consultar o terminal da instalação e `backend/.env` |

O inicializador não exclui automaticamente bancos existentes nem redefine suas credenciais.

</details>

---

## Documentação técnica

| Documento | Conteúdo |
|:---|:---|
| [API.md](Docs/API.md) | Rotas, métodos HTTP e comunicação com o backend |
| [MODELAGEM.md](Docs/MODELAGEM.md) | Requisitos e estrutura de dados |
| [CASOS_DE_USO.md](Docs/CASOS_DE_USO.md) | Interações entre usuários e sistema |
| [TESTES.md](Docs/TESTES.md) | Registros de testes e validações |
| [schema.sql](database/schema.sql) | Estrutura relacional do PostgreSQL |
| [permissions.sql](database/permissions.sql) | Permissões do usuário da aplicação |
| [upgrade_movimentacoes.sql](database/upgrade_movimentacoes.sql) | Migração das movimentações |

Os documentos do repositório registram diferentes etapas do desenvolvimento. Em caso de divergência entre documentação anterior e implementação atual, deve-se consultar o código-fonte da versão utilizada.

---

## Referências técnicas

- [React — Documentação oficial](https://react.dev/)
- [Vite — Documentação oficial](https://vite.dev/)
- [Node.js — Documentação oficial](https://nodejs.org/docs/)
- [Express — Documentação oficial](https://expressjs.com/)
- [PostgreSQL — Documentação oficial](https://www.postgresql.org/docs/)
- [Node PostgreSQL](https://node-postgres.com/)
- [Git — Documentação oficial](https://git-scm.com/doc)
- [GitHub Docs](https://docs.github.com/)
- [Conventional Commits](https://www.conventionalcommits.org/pt-br/v1.0.0/)
- [OMG — Unified Modeling Language 2.5.1](https://www.omg.org/spec/UML/2.5.1/)
- [Nielsen Norman Group — 10 Heurísticas de Usabilidade](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [W3C — Diretrizes de Acessibilidade](https://www.w3.org/WAI/standards-guidelines/wcag/)

---

## Considerações finais

O desenvolvimento do FarmaNorte representa a aplicação dos conhecimentos adquiridos ao longo da graduação em Sistemas de Informação.

Durante sua construção, foram trabalhados conceitos de engenharia de requisitos, modelagem de sistemas, arquitetura de software, programação web, banco de dados, segurança, usabilidade, testes e versionamento.

Cada etapa contribuiu para compreender que desenvolver software não significa apenas escrever código. Significa entender um problema, definir responsabilidades, estabelecer regras, tomar decisões e construir uma aplicação que corresponda às necessidades identificadas.

O projeto também representa meu interesse em desenvolver tecnologia a partir da realidade da região onde vivo e estudo.

A Amazônia possui desafios próprios, e acredito que parte da formação de um profissional de tecnologia consiste em reconhecer essas particularidades e buscar soluções que façam sentido para as pessoas que vivem nessa região.

O FarmaNorte é uma contribuição acadêmica nessa direção.

---

## Autor

<div align="center">

<a href="https://github.com/pJhevison">
    <img src="https://github.com/pJhevison.png?size=200" width="120" alt="Pedro Jhevison">
</a>

### Pedro Jhevison

Graduando em Bacharelado em Sistemas de Informação

**Universidade Federal do Amazonas — UFAM**

Instituto de Ciências Exatas e Tecnologia — ICET

**Engenharia de Software B | Desenvolvimento Web**

Itacoatiara — Amazonas, Brasil

[![GitHub](https://img.shields.io/badge/GitHub-pJhevison-181717?style=for-the-badge&logo=github)](https://github.com/pJhevison)

</div>

---

<div align="center">

**FarmaNorte — 2026**

Desenvolvido na Amazônia, pensando nas necessidades da Amazônia.

*Conhecimento, tecnologia e responsabilidade social.*

[Voltar ao início](#farmanorte)

</div>
