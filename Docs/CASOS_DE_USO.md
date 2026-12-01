# Casos de Uso - FarmaNorte

## 1. Objetivo

Identificar os principais atores do sistema e descrever suas interações com as funcionalidades do FarmaNorte, incluindo o controle de estoque, a classificação das movimentações, a distribuição de medicamentos e o registro das dispensações.

## 2. Atores

- Administrador: responsável pelo gerenciamento geral do sistema.
- Gestor: responsável pela gestão de medicamentos, unidades, estoques, movimentações e transferências.
- Farmacêutico: responsável pela consulta de medicamentos e dispensação mediante receita.

## 3. Casos de uso

| Código | Caso de uso | Atores |
| --- | --- | --- |
| UC01 | Realizar login | Todos |
| UC02 | Consultar dashboard | Todos |
| UC03 | Gerenciar medicamentos | Administrador e Gestor |
| UC04 | Gerenciar unidades de saúde | Administrador e Gestor |
| UC05 | Consultar estoque | Todos |
| UC06 | Registrar entrada e saída classificada | Administrador e Gestor |
| UC07 | Consultar alertas de estoque | Todos |
| UC08 | Transferir medicamentos | Administrador e Gestor |
| UC09 | Registrar dispensação | Administrador e Farmacêutico |
| UC10 | Consultar histórico de movimentações | Todos |
| UC11 | Gerenciar usuários | Administrador |
| UC12 | Encerrar sessão | Todos |
| UC13 | Consultar medicamentos e unidades | Todos |
| UC14 | Definir estoque mínimo | Administrador e Gestor |
| UC15 | Baixar receita anexada | Administrador e Farmacêutico |

## 4. Diagrama de casos de uso

```mermaid
flowchart LR
    A((Administrador))
    G((Gestor))
    F((Farmaceutico))

    subgraph Sistema[FarmaNorte]
        UC01([Realizar login])
        UC02([Consultar dashboard])
        UC03([Gerenciar medicamentos])
        UC04([Gerenciar unidades])
        UC05([Consultar estoque])
        UC06([Registrar movimentacao classificada])
        UC07([Consultar alertas])
        UC08([Transferir medicamentos])
        UC09([Registrar dispensacao])
        UC10([Consultar historico])
        UC11([Gerenciar usuarios])
        UC12([Encerrar sessao])
        UC13([Consultar medicamentos e unidades])
        UC14([Definir estoque minimo])
        UC15([Baixar receita])
    end

    A --- UC01
    A --- UC02
    A --- UC03
    A --- UC04
    A --- UC05
    A --- UC06
    A --- UC07
    A --- UC08
    A --- UC09
    A --- UC10
    A --- UC11
    A --- UC12
    A --- UC13
    A --- UC14
    A --- UC15

    G --- UC01
    G --- UC02
    G --- UC03
    G --- UC04
    G --- UC05
    G --- UC06
    G --- UC07
    G --- UC08
    G --- UC10
    G --- UC12
    G --- UC13
    G --- UC14

    F --- UC01
    F --- UC02
    F --- UC05
    F --- UC07
    F --- UC09
    F --- UC10
    F --- UC12
    F --- UC13
    F --- UC15
```

## 5. Especificação dos casos de uso

### UC01 - Realizar login

Atores: todos os usuários.

Pré-condição: possuir cadastro ativo no sistema.

Fluxo principal:

1. O usuário acessa a tela de login.
2. Informa seu e-mail e senha.
3. O frontend envia os dados para a API.
4. O backend valida as credenciais.
5. O sistema gera um token de autenticação.
6. O usuário acessa o painel conforme seu perfil.

Fluxos alternativos:

- Credenciais inválidas: o sistema informa o erro e impede o acesso.
- Usuário inativo: autenticação rejeitada.
- Excesso de tentativas: aplicação do mecanismo de limitação de login.

Pós-condição: usuário autenticado.

### UC02 - Consultar dashboard

Atores: todos os usuários.

Pré-condição: usuário autenticado.

Fluxo principal:

1. O usuário acessa o dashboard.
2. O frontend solicita os indicadores à API.
3. O backend consulta o PostgreSQL.
4. O sistema apresenta os indicadores gerenciais.
5. São exibidos os alertas de estoque e as movimentações recentes.

Fluxo alternativo:

- Falha de comunicação com a API: o sistema apresenta uma mensagem de erro.

Pós-condição: indicadores consultados.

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

Fluxos alternativos:

- Dados inválidos: operação rejeitada.
- Restrições de integridade impedem a exclusão.
- Usuário sem autorização: acesso negado.

Pós-condição: cadastro de unidades atualizado.

### UC05 - Consultar estoque

Atores: todos os usuários.

Pré-condição: usuário autenticado.

Fluxo principal:

1. O usuário acessa o módulo de estoque.
2. O frontend solicita os registros à API.
3. O backend consulta os estoques por unidade e medicamento.
4. O sistema apresenta a quantidade disponível.
5. São apresentados os limites mínimos e a situação do estoque.
6. O usuário pode pesquisar os registros.

Pós-condição: estoque consultado.

### UC06 - Registrar entrada e saída classificada

Atores: Administrador e Gestor.

Pré-condições:

- Usuário autenticado e autorizado.
- Unidade de saúde cadastrada e ativa.
- Medicamento cadastrado e ativo.
- Existência de saldo suficiente, quando se tratar de saída.

Fluxo principal:

1. O usuário acessa o módulo de estoque ou movimentações.
2. Seleciona a opção Movimentar estoque.
3. Seleciona a unidade de saúde.
4. Seleciona o medicamento.
5. Informa a quantidade.
6. Seleciona o tipo de movimentação: entrada ou saída.
7. Seleciona um motivo compatível com o tipo.
8. Informa a origem, o destino ou o local da ocorrência, quando aplicável.
9. Informa a justificativa da movimentação.
10. Confirma a operação.
11. O frontend envia os dados para a API.
12. O backend verifica os dados e as permissões.
13. O sistema inicia uma transação no PostgreSQL.
14. O saldo do estoque é atualizado.
15. A movimentação é registrada com os dados de rastreabilidade.
16. A transação é confirmada.
17. O sistema informa que a operação foi realizada.

#### Motivos de entrada

| Motivo | Informação complementar |
| --- | --- |
| Recebimento de fornecedor | Fornecedor ou origem |
| Ajuste de inventário | Não se aplica |

#### Motivos de saída

| Motivo | Informação complementar |
| --- | --- |
| Vencimento | Destino responsável pelo descarte |
| Avaria | Local de segregação ou setor responsável |
| Perda | Local da ocorrência |
| Devolução ao fornecedor | Fornecedor destinatário |
| Recolhimento para análise | Setor responsável pela análise |
| Consumo interno | Departamento destinatário |
| Ajuste de inventário | Não se aplica |

#### Fluxos alternativos

FA01 - Quantidade inválida:

- O sistema rejeita quantidades não inteiras ou menores que um.
- A API retorna HTTP 400.

FA02 - Motivo incompatível:

- O sistema rejeita motivos incompatíveis com o tipo informado.
- A API retorna HTTP 400.

FA03 - Justificativa ausente:

- O sistema exige uma justificativa para toda movimentação manual.
- A API retorna HTTP 400.

FA04 - Contraparte ausente:

- O sistema exige a origem, o destino ou o local da ocorrência quando aplicável.
- A API retorna HTTP 400.

FA05 - Ajuste de inventário:

- O usuário informa a diferença identificada na contagem.
- O campo contraparte não é exigido.
- A justificativa permanece obrigatória.

FA06 - Saldo insuficiente:

- O sistema impede a retirada de quantidade superior ao estoque disponível.
- A API retorna HTTP 409.
- Nenhuma movimentação é registrada.

FA07 - Unidade ou medicamento inexistente ou inativo:

- A operação é rejeitada.
- A API retorna HTTP 409.

FA08 - Usuário sem permissão:

- O backend impede a operação.
- A API retorna HTTP 403.

FA09 - Falha durante a transação:

- O PostgreSQL desfaz as alterações da transação.
- O sistema informa o erro.

Pós-condições:

- Estoque atualizado.
- Movimentação registrada.
- Motivo e justificativa armazenados.
- Contraparte registrada quando aplicável.
- Usuário responsável identificado.
- Data e hora preservadas no histórico.

#### Diagrama de sequência

```mermaid
sequenceDiagram
    actor U as Usuario
    participant F as Frontend React
    participant A as API Express
    participant V as Validation Service
    participant S as Stock Service
    participant P as PostgreSQL

    U->>F: Informa dados da movimentacao
    F->>A: POST /api/movimentacoes
    A->>V: Validar dados

    alt Dados invalidos
        V-->>A: Erro de validacao
        A-->>F: HTTP 400
        F-->>U: Apresentar erro
    else Dados validos
        V-->>A: Validacao aprovada
        A->>P: BEGIN
        A->>S: Verificar estoque e atualizar saldo
        S->>P: UPDATE estoques

        alt Saldo insuficiente
            P-->>S: Atualizacao rejeitada
            S-->>A: Erro de saldo
            A->>P: ROLLBACK
            A-->>F: HTTP 409
        else Saldo suficiente
            A->>S: Registrar movimentacao
            S->>P: INSERT movimentacoes
            P-->>S: Registro criado
            A->>P: COMMIT
            A-->>F: HTTP 201
            F-->>U: Operacao confirmada
        end
    end
```

### UC07 - Consultar alertas de estoque

Atores: todos os usuários.

Pré-condição: usuário autenticado.

Fluxo principal:

1. O usuário acessa o dashboard ou o módulo de estoque.
2. O sistema compara a quantidade disponível com o estoque mínimo.
3. Os registros com quantidade menor ou igual ao limite mínimo são identificados.
4. O usuário visualiza os alertas.

Pós-condição: situação do estoque consultada.

### UC08 - Transferir medicamentos

Atores: Administrador e Gestor.

Pré-condições:

- Usuário autenticado e autorizado.
- Unidades de origem e destino cadastradas e ativas.
- Medicamento cadastrado e ativo.
- Saldo suficiente na origem.

Fluxo principal:

1. O usuário seleciona a unidade de origem.
2. Seleciona a unidade de destino.
3. Informa o medicamento e a quantidade.
4. O backend valida a solicitação.
5. O sistema inicia uma transação.
6. O estoque da origem é reduzido.
7. O estoque do destino é aumentado.
8. O registro da transferência é criado.
9. São registradas duas movimentações vinculadas à transferência.
10. A transação é confirmada.
11. O sistema apresenta os saldos atualizados.

Fluxos alternativos:

- Origem e destino iguais: operação rejeitada.
- Saldo insuficiente: operação rejeitada.
- Dados inválidos: operação rejeitada.
- Falha durante a transação: alterações no banco desfeitas por ROLLBACK.

Pós-condição: transferência registrada e estoques atualizados.

#### Observações

As transferências geram automaticamente uma movimentação de saída na origem e uma movimentação de entrada no destino.

Os novos campos motivo e contraparte não são exigidos nesse módulo.

A transferência não possui atualmente uma etapa independente de confirmação de recebimento.

### UC09 - Registrar dispensação

Atores: Administrador e Farmacêutico.

Pré-condições:

- Usuário autenticado e autorizado.
- Medicamento disponível em estoque.
- Receita válida para anexação.

Fluxo principal:

1. O usuário acessa o módulo de dispensações.
2. Informa o nome fictício do paciente.
3. Seleciona a unidade e o medicamento.
4. Informa a quantidade.
5. Anexa a receita médica fictícia.
6. O backend valida os dados e o arquivo.
7. O sistema inicia a transação de estoque.
8. A quantidade é descontada do estoque.
9. A dispensação é registrada.
10. Uma movimentação de saída vinculada à dispensação é registrada.
11. A transação é confirmada.

Fluxos alternativos:

- Receita ausente ou inválida: operação rejeitada.
- Arquivo superior a 5 MB: operação rejeitada.
- Quantidade superior ao estoque: operação rejeitada.
- Usuário sem autorização: acesso negado.
- Falha durante a transação: alterações no banco desfeitas e remoção do anexo recém-gravado solicitada pelo backend.

Pós-condição: dispensação registrada e estoque atualizado.

#### Observações

A dispensação deve ocorrer em seu módulo específico.

Os campos motivo e contraparte não são exigidos, pois o registro da saída está vinculado à dispensação.

### UC10 - Consultar histórico de movimentações

Atores: todos os usuários.

Pré-condição: usuário autenticado.

Fluxo principal:

1. O usuário acessa o módulo de movimentações.
2. O frontend solicita os registros à API.
3. O backend consulta a tabela movimentacoes e os registros relacionados.
4. O sistema apresenta o histórico das entradas e saídas.
5. O usuário visualiza os dados de rastreabilidade.
6. O usuário pode pesquisar os registros disponíveis.

Informações apresentadas:

- Data e hora.
- Unidade de saúde.
- Medicamento.
- Tipo de movimentação.
- Quantidade.
- Profissional responsável.
- Motivo.
- Origem, destino ou local relacionado.
- Observação ou justificativa.

Fluxos alternativos:

- Registro anterior à atualização: pode ser apresentado como Não classificado.
- Transferência: motivo apresentado como Transferência.
- Dispensação: motivo apresentado como Dispensação.
- Ajuste de inventário: contraparte apresentada como Não se aplica.

Pós-condição: histórico consultado sem alteração dos registros.

O histórico não possui operações de edição ou exclusão direta na interface ou na API.

Eventuais correções de saldo devem ser registradas como novas movimentações.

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
- Registro vinculado a operações existentes: exclusão pode ser impedida pelas restrições do banco.

Pós-condição: cadastro de usuários atualizado.

### UC12 - Encerrar sessão

Atores: todos os usuários.

Pré-condição: usuário autenticado.

Fluxo principal:

1. O usuário seleciona a opção de sair.
2. O frontend solicita o encerramento da sessão.
3. O backend invalida o token.
4. O frontend remove os dados locais da sessão.
5. O usuário retorna à tela de login.

Pós-condição: sessão encerrada.

### UC13 - Consultar medicamentos e unidades

Atores: todos os usuários.

Pré-condição: usuário autenticado.

Fluxo principal:

1. O usuário acessa o módulo de medicamentos ou unidades.
2. O sistema solicita os registros à API.
3. O backend consulta os dados no PostgreSQL.
4. A interface apresenta os registros disponíveis.
5. O usuário pode pesquisar os dados.

Pós-condição: informações consultadas.

### UC14 - Definir estoque mínimo

Atores: Administrador e Gestor.

Pré-condição: usuário autenticado e autorizado.

Fluxo principal:

1. O usuário acessa o módulo de estoque.
2. Seleciona um registro.
3. Seleciona a opção de editar estoque mínimo.
4. Informa o novo limite.
5. O backend valida os dados.
6. O estoque mínimo é atualizado no PostgreSQL.
7. O sistema apresenta a situação atualizada do estoque.

Fluxos alternativos:

- Valor negativo ou não inteiro: operação rejeitada.
- Usuário sem permissão: acesso negado.

Pós-condição: estoque mínimo atualizado.

### UC15 - Baixar receita anexada

Atores: Administrador e Farmacêutico.

Pré-condições:

- Usuário autenticado e autorizado.
- Dispensação registrada.
- Arquivo disponível no armazenamento local.

Fluxo principal:

1. O usuário acessa o módulo de dispensações.
2. Localiza o registro desejado.
3. Seleciona a opção Baixar receita.
4. O frontend solicita o arquivo à API.
5. O backend verifica a autenticação e as permissões.
6. O arquivo é localizado.
7. A receita é disponibilizada para download.

Fluxos alternativos:

- Arquivo inexistente: HTTP 404.
- Usuário não autenticado: HTTP 401.
- Usuário sem permissão: HTTP 403.

Pós-condição: arquivo disponibilizado ao usuário autorizado.

## 6. Matriz de permissões

| Caso de uso | Administrador | Gestor | Farmacêutico |
| --- | --- | --- | --- |
| Realizar login | Sim | Sim | Sim |
| Consultar dashboard | Sim | Sim | Sim |
| Gerenciar medicamentos | Sim | Sim | Não |
| Gerenciar unidades | Sim | Sim | Não |
| Consultar estoque | Sim | Sim | Sim |
| Registrar movimentações manuais | Sim | Sim | Não |
| Consultar alertas | Sim | Sim | Sim |
| Realizar transferências | Sim | Sim | Não |
| Consultar transferências | Sim | Sim | Sim |
| Registrar e consultar dispensações | Sim | Não | Sim |
| Consultar histórico | Sim | Sim | Sim |
| Gerenciar usuários | Sim | Não | Não |
| Encerrar sessão | Sim | Sim | Sim |
| Consultar medicamentos e unidades | Sim | Sim | Sim |
| Definir estoque mínimo | Sim | Sim | Não |
| Baixar receita | Sim | Não | Sim |

## 7. Regras gerais

- As rotas protegidas exigem autenticação.
- As permissões são verificadas pelo backend.
- As operações respeitam as restrições de integridade do PostgreSQL.
- As quantidades movimentadas devem ser inteiras e positivas.
- O estoque não pode apresentar saldo negativo.
- As movimentações manuais exigem classificação e justificativa.
- A contraparte é obrigatória, exceto nos ajustes de inventário.
- As transferências e dispensações possuem módulos específicos.
- Os registros históricos anteriores à atualização são preservados.
- Os dados de demonstração devem ser fictícios.

## 8. Limitações

Os casos de uso representam as funcionalidades disponíveis na versão acadêmica atual.

Não estão implementados:

- Controle individualizado de medicamentos por lote.
- Controle automático de validade.
- Anexos fotográficos de ocorrências de estoque.
- Aprovação de movimentações por setor.
- Estoque separado para quarentena.
- Confirmação de recebimento de transferências.

O registro de uma saída por vencimento, avaria ou recolhimento representa uma classificação administrativa e uma redução do estoque disponível, não um processo completo de descarte ou análise farmacêutica.

## 9. Atualização e validação

Em 01/12/2026, o caso de uso UC06 foi ampliado para incorporar a classificação das movimentações manuais.

O caso de uso UC10 também foi atualizado para apresentar as informações de rastreabilidade.

A atualização foi validada por cinco testes unitários aprovados e pela execução bem-sucedida do script de integração, que reportou treze verificações aprovadas.

Os casos UC14 e UC15 documentam funcionalidades que já estavam implementadas no sistema.

---

FarmaNorte - UFAM/ICET - 2026.