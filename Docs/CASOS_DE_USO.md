# Casos de Uso - FarmaNorte

## 1. Objetivo

Identificar os principais atores do sistema e descrever suas interações com as funcionalidades do FarmaNorte.

## 2. Atores

- Administrador: responsável pelo gerenciamento geral do sistema.
- Gestor: responsável pela gestão de medicamentos, unidades, estoques e transferências.
- Farmacêutico: responsável pela consulta de medicamentos e dispensação mediante receita.

## 3. Casos de uso

| Código | Caso de uso | Atores |
| --- | --- | --- |
| UC01 | Realizar login | Todos |
| UC02 | Consultar dashboard | Todos |
| UC03 | Gerenciar medicamentos | Administrador e Gestor |
| UC04 | Gerenciar unidades de saúde | Administrador e Gestor |
| UC05 | Consultar estoque | Todos |
| UC06 | Registrar entrada e saída | Administrador e Gestor |
| UC07 | Consultar alertas de estoque | Todos |
| UC08 | Transferir medicamentos | Administrador e Gestor |
| UC09 | Registrar dispensação | Administrador e Farmacêutico |
| UC10 | Consultar histórico | Todos |
| UC11 | Gerenciar usuários | Administrador |
| UC12 | Encerrar sessão | Todos |
| UC13 | Consultar medicamentos e unidades | Todos |

## 4. Especificação dos principais casos de uso

### UC01 - Realizar login

Ator: todos os usuários.

Pré-condição: possuir cadastro ativo no sistema.

Fluxo principal:

1. O usuário acessa a tela de login.
2. Informa seu e-mail e senha.
3. O frontend envia os dados para a API.
4. O backend valida as credenciais.
5. O sistema gera um token de autenticação.
6. O usuário acessa o painel conforme seu perfil.

Fluxo alternativo:

- Credenciais inválidas: o sistema informa o erro e impede o acesso.

Pós-condição: usuário autenticado.

### UC03 - Gerenciar medicamentos

Atores: Administrador e Gestor.

Pré-condição: usuário autenticado e autorizado.

Fluxo principal:

1. O usuário acessa o módulo de medicamentos.
2. Seleciona uma operação de cadastro, consulta, edição ou exclusão.
3. Informa ou modifica os dados necessários.
4. O sistema valida as informações.
5. A API realiza a operação no PostgreSQL.
6. A interface apresenta o resultado.

Fluxos alternativos:

- Dados inválidos: operação rejeitada.
- Registro vinculado a outras tabelas: exclusão impedida.
- Usuário sem permissão: acesso negado.

Pós-condição: cadastro atualizado conforme a operação realizada.

### UC04 - Gerenciar unidades de saúde

Atores: Administrador e Gestor.

Pré-condição: usuário autenticado e autorizado.

Fluxo principal:

1. O usuário acessa o módulo de unidades de saúde.
2. Seleciona a operação desejada.
3. Informa os dados da unidade.
4. O backend valida as informações.
5. O PostgreSQL registra as alterações.
6. O sistema apresenta o resultado.

Fluxo alternativo:

- Dados inválidos ou restrições de integridade impedem a operação.

Pós-condição: cadastro de unidades atualizado.

### UC06 - Registrar entrada e saída

Atores: Administrador e Gestor.

Pré-condição: unidade e medicamento cadastrados.

Fluxo principal:

1. O usuário acessa o módulo de estoque.
2. Seleciona a unidade e o medicamento.
3. Informa a quantidade e o tipo de movimentação.
4. O sistema valida os dados.
5. O estoque é atualizado.
6. A movimentação é registrada no histórico.

Fluxo alternativo:

- Quantidade inválida ou saldo insuficiente: operação rejeitada.

Pós-condição: estoque e histórico atualizados.

### UC08 - Transferir medicamentos

Atores: Administrador e Gestor.

Pré-condição: unidades cadastradas e saldo suficiente na origem.

Fluxo principal:

1. O usuário seleciona a unidade de origem.
2. Seleciona a unidade de destino.
3. Informa o medicamento e a quantidade.
4. O backend valida a solicitação.
5. O estoque da origem é reduzido.
6. O estoque do destino é aumentado.
7. As movimentações são registradas.
8. A transação é confirmada.

Fluxos alternativos:

- Origem e destino iguais: operação rejeitada.
- Saldo insuficiente: operação rejeitada.
- Falha durante a transação: alterações no banco desfeitas por ROLLBACK.

Pós-condição: transferência registrada e estoques atualizados.

### UC09 - Registrar dispensação

Atores: Administrador e Farmacêutico.

Pré-condição: usuário autorizado e medicamento disponível em estoque.

Fluxo principal:

1. O usuário acessa o módulo de dispensações.
2. Informa o nome do paciente.
3. Seleciona a unidade e o medicamento.
4. Informa a quantidade.
5. Anexa a receita médica.
6. O backend valida os dados e o arquivo.
7. A quantidade é descontada do estoque.
8. A dispensação e a movimentação são registradas.

Fluxos alternativos:

- Receita ausente ou inválida: operação rejeitada.
- Quantidade superior ao estoque: operação rejeitada.
- Usuário sem autorização: acesso negado.

Pós-condição: dispensação registrada e estoque atualizado.

### UC11 - Gerenciar usuários

Ator: Administrador.

Pré-condição: possuir sessão administrativa válida.

Fluxo principal:

1. O administrador acessa o módulo de usuários.
2. Seleciona a operação desejada.
3. Informa os dados do usuário e seu perfil.
4. O backend valida as informações.
5. A senha é protegida por hash com salt quando cadastrada ou alterada.
6. O sistema registra as alterações no PostgreSQL.

Fluxos alternativos:

- E-mail duplicado: operação rejeitada.
- Perfil inválido: operação rejeitada.
- Usuário sem permissão administrativa: acesso negado.

Pós-condição: cadastro de usuários atualizado.

## 5. Regras gerais

- As rotas protegidas exigem autenticação.
- As permissões são verificadas pelo backend.
- As operações respeitam as restrições de integridade do PostgreSQL.
- Os dados de demonstração devem ser fictícios.

---

FarmaNorte - UFAM/ICET - 2026.