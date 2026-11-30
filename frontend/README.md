# FarmaNorte - Frontend

Interface web do Sistema de Gestão Farmacêutica e Distribuição de Medicamentos.

## Tecnologias

- React
- Vite
- JavaScript
- JSX
- HTML5
- CSS3
- Fetch API

## Funcionalidades

- Tela de login.
- Dashboard gerencial.
- Navegação entre módulos.
- Cadastro de medicamentos e unidades de saúde.
- Controle de estoque.
- Transferências de medicamentos.
- Dispensação com anexo de receitas.
- Histórico de movimentações.
- Gerenciamento de usuários.
- Interface responsiva.
- Exibição de mensagens de sucesso e erro.

## Estrutura

- public/: recursos visuais e ilustrações.
- src/components/: componentes reutilizáveis.
- src/pages/: páginas e módulos do sistema.
- src/styles/: estilos e identidade visual.
- src/api.js: comunicação com a API REST.
- src/App.jsx: gerenciamento da aplicação.
- src/main.jsx: inicialização do React.

## Instalação

```bash
npm ci
```

## Execução

```bash
npm run dev
```

Endereço da aplicação:

http://127.0.0.1:5173/

## Integração com o backend

O frontend utiliza Fetch API para enviar requisições HTTP e receber respostas no formato JSON.

Endereço da API REST:

http://127.0.0.1:3000/api

O backend e o PostgreSQL devem estar funcionando para que todas as funcionalidades estejam disponíveis.

## Build de produção

```bash
npm run build
```

Para visualizar a versão compilada:

```bash
npm run preview
```

## Validação

Em 30/11/2026, o build do frontend foi concluído com sucesso, com 26 módulos transformados e sem erros de compilação.

Também foram realizados testes manuais de autenticação, dashboard e CRUD de medicamentos.

## Autor

Pedro Jhevison Menezes de Souza

UFAM - ICET

Sistemas de Informação - 2026