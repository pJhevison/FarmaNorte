# Documentação da API REST - FarmaNorte

## 1. Visão geral

A API REST do FarmaNorte foi desenvolvida utilizando Node.js, Express e PostgreSQL. Ela permite a comunicação entre o frontend React e o banco de dados.

URL base: http://127.0.0.1:3000/api

Formato das requisições: JSON.

## 2. Autenticação

As rotas protegidas exigem um token de autenticação enviado no cabeçalho HTTP:

```http
Authorization: Bearer TOKEN
Content-Type: application/json
```

Os tokens possuem validade de oito horas e as sessões são armazenadas em memória no servidor.

## 3. Perfis de acesso

- A: Administrador.
- G: Gestor.
- F: Farmacêutico.
- Público: não exige autenticação.

## 4. Endpoints de autenticação

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /health | Verificar API e banco | Público |
| POST | /auth/login | Autenticar usuário | Público |
| GET | /auth/me | Consultar usuário autenticado | A, G, F |
| POST | /auth/logout | Encerrar sessão | A, G, F |

### Exemplo de login

POST /api/auth/login

```json
{
  "email": "admin@farmanorte.test",
  "senha": "SENHA_CONFIGURADA"
}
```

Resposta: HTTP 200.

```json
{
  "token": "TOKEN_GERADO",
  "usuario": {
    "id": 1,
    "nome": "Administrador",
    "email": "admin@farmanorte.test",
    "perfil": "administrador",
    "ativo": true
  }
}
```

## 5. Dashboard

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /dashboard | Consultar indicadores, alertas e movimentações recentes | A, G, F |

A resposta contém os campos indicadores, alertas e recentes.

As movimentações recentes também incluem os novos atributos motivo e contraparte, quando disponíveis.

## 6. Medicamentos

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /medicamentos | Listar medicamentos | A, G, F |
| GET | /medicamentos/:id | Consultar medicamento | A, G, F |
| POST | /medicamentos | Cadastrar medicamento | A, G |
| PUT | /medicamentos/:id | Atualizar medicamento | A, G |
| DELETE | /medicamentos/:id | Excluir medicamento | A, G |

### Exemplo de cadastro

POST /api/medicamentos

```json
{
  "nome": "Dipirona",
  "principio_ativo": "Dipirona sódica",
  "concentracao": "500 mg",
  "apresentacao": "Comprimido",
  "ativo": true
}
```

Resposta: HTTP 201, com o registro criado.

## 7. Unidades de saúde

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /unidades | Listar unidades | A, G, F |
| GET | /unidades/:id | Consultar unidade | A, G, F |
| POST | /unidades | Cadastrar unidade | A, G |
| PUT | /unidades/:id | Atualizar unidade | A, G |
| DELETE | /unidades/:id | Excluir unidade | A, G |

### Exemplo de cadastro

POST /api/unidades

```json
{
  "nome": "Unidade de demonstração",
  "municipio": "Itacoatiara",
  "endereco": "Endereço fictício",
  "telefone": "",
  "ativo": true
}
```

Resposta: HTTP 201, com o registro criado.

## 8. Estoques

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /estoques | Listar estoques | A, G, F |
| PUT | /estoques/:unidade/:medicamento | Atualizar estoque mínimo | A, G |

### Exemplo de atualização

PUT /api/estoques/1/1

```json
{
  "estoque_minimo": 10
}
```

Resposta: HTTP 200, com o estoque atualizado.

## 9. Movimentações

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /movimentacoes | Consultar histórico | A, G, F |
| POST | /movimentacoes | Registrar entrada ou saída classificada | A, G |

A atualização de 01/12/2026 acrescentou a classificação das movimentações manuais, permitindo identificar o motivo, a origem, o destino ou o local da ocorrência e a justificativa da operação.

### 9.1. Campos da requisição

POST /api/movimentacoes

| Campo | Tipo | Obrigatório | Descrição |
| --- | --- | --- | --- |
| unidade_id | Integer | Sim | Identificador da unidade de saúde |
| medicamento_id | Integer | Sim | Identificador do medicamento |
| quantidade | Integer | Sim | Quantidade inteira e positiva |
| tipo | String | Sim | entrada ou saida |
| motivo | String | Sim | Motivo compatível com o tipo |
| contraparte | String | Condicional | Origem, destino ou local da ocorrência |
| observacao | String | Sim | Justificativa da movimentação |

O campo contraparte aceita até 150 caracteres.

O campo observacao aceita até 500 caracteres.

A contraparte é obrigatória, exceto quando o motivo informado é ajuste_inventario.

### 9.2. Motivos permitidos para entradas

| Identificador | Descrição | Informação complementar |
| --- | --- | --- |
| fornecimento | Recebimento de fornecedor | Fornecedor ou origem |
| ajuste_inventario | Ajuste de inventário | Não se aplica |

### 9.3. Motivos permitidos para saídas

| Identificador | Descrição | Informação complementar |
| --- | --- | --- |
| vencimento | Vencimento | Destino responsável pelo descarte |
| avaria | Avaria | Local de segregação ou setor responsável |
| perda | Perda | Local da ocorrência |
| devolucao_fornecedor | Devolução ao fornecedor | Fornecedor destinatário |
| recolhimento_analise | Recolhimento para análise | Setor responsável pela análise |
| consumo_interno | Consumo interno | Departamento destinatário |
| ajuste_inventario | Ajuste de inventário | Não se aplica |

Os identificadores devem ser enviados exatamente conforme definidos nas tabelas.

Transferências e dispensações não são motivos disponíveis nas movimentações manuais, pois possuem endpoints específicos.

### 9.4. Exemplo de entrada por fornecimento

POST /api/movimentacoes

```json
{
  "unidade_id": 1,
  "medicamento_id": 1,
  "quantidade": 20,
  "tipo": "entrada",
  "motivo": "fornecimento",
  "contraparte": "Fornecedor fictício",
  "observacao": "Recebimento de medicamentos para reposição do estoque"
}
```

Resposta: HTTP 201.

Exemplo ilustrativo, considerando saldo inicial igual a zero:

```json
{
  "registro": {
    "id": 101,
    "unidade_id": 1,
    "medicamento_id": 1,
    "usuario_id": 1,
    "transferencia_id": null,
    "dispensacao_id": null,
    "tipo": "entrada",
    "quantidade": 20,
    "observacao": "Recebimento de medicamentos para reposição do estoque",
    "criado_em": "2026-12-01T20:00:00.000Z",
    "motivo": "fornecimento",
    "contraparte": "Fornecedor fictício"
  },
  "saldo": 20
}
```

O campo registro contém a movimentação persistida no PostgreSQL.

O campo saldo representa a quantidade atualizada do medicamento na unidade.

Os identificadores e a data apresentados são ilustrativos.

### 9.5. Exemplo de saída por avaria

POST /api/movimentacoes

```json
{
  "unidade_id": 1,
  "medicamento_id": 1,
  "quantidade": 2,
  "tipo": "saida",
  "motivo": "avaria",
  "contraparte": "Setor responsável fictício",
  "observacao": "Retirada de medicamentos com embalagem danificada"
}
```

Resposta: HTTP 201, contendo o registro da saída e o saldo atualizado.

A quantidade informada é descontada do estoque disponível.

O campo contraparte registra a informação administrativa fornecida pelo usuário. Não representa uma transferência automática para outro estoque.

### 9.6. Exemplo de saída por vencimento

POST /api/movimentacoes

```json
{
  "unidade_id": 1,
  "medicamento_id": 1,
  "quantidade": 3,
  "tipo": "saida",
  "motivo": "vencimento",
  "contraparte": "Setor responsável pelo descarte",
  "observacao": "Retirada de medicamentos identificados como vencidos"
}
```

Resposta: HTTP 201, contendo o registro e o saldo atualizado.

A classificação registra o motivo informado pelo usuário. O sistema ainda não realiza controle individualizado de lotes ou identificação automática de medicamentos vencidos.

### 9.7. Exemplo de ajuste de inventário

POST /api/movimentacoes

```json
{
  "unidade_id": 1,
  "medicamento_id": 1,
  "quantidade": 2,
  "tipo": "entrada",
  "motivo": "ajuste_inventario",
  "observacao": "Diferença identificada durante a contagem física"
}
```

Resposta: HTTP 201.

Nos ajustes de inventário, o campo contraparte é armazenado como null.

O ajuste pode ser de entrada ou saída, dependendo da diferença identificada no estoque.

A justificativa permanece obrigatória.

### 9.8. Exemplo de movimentação inválida

```json
{
  "unidade_id": 1,
  "medicamento_id": 1,
  "quantidade": 5,
  "tipo": "entrada",
  "motivo": "vencimento",
  "contraparte": "Setor fictício",
  "observacao": "Exemplo de operação incompatível"
}
```

Resposta: HTTP 400.

```json
{
  "erro": "Motivo inválido para o tipo de movimentação."
}
```

A operação é rejeitada porque vencimento é um motivo permitido apenas para saídas.

Nenhuma alteração é realizada no estoque.

### 9.9. Regras de validação

- O usuário deve estar autenticado.
- Somente administradores e gestores podem registrar movimentações manuais.
- O tipo deve ser entrada ou saida.
- O motivo deve ser compatível com o tipo.
- A quantidade deve ser inteira e positiva.
- A unidade e o medicamento devem existir e estar ativos.
- A justificativa é obrigatória.
- A contraparte é obrigatória, exceto nos ajustes de inventário.
- O estoque não pode ficar negativo.
- O usuário responsável é identificado pela sessão.
- A atualização do estoque e o registro da movimentação utilizam a mesma transação.

### 9.10. Respostas HTTP das movimentações

| Código | Significado |
| --- | --- |
| 201 | Movimentação registrada com sucesso |
| 400 | Dados inválidos ou informações obrigatórias ausentes |
| 401 | Usuário não autenticado |
| 403 | Perfil sem permissão |
| 409 | Saldo insuficiente ou unidade ou medicamento inexistente ou inativo |
| 500 | Erro interno do servidor |

### 9.11. Consulta do histórico

GET /api/movimentacoes

A resposta apresenta uma lista de movimentações, incluindo:

- Identificador do registro.
- Unidade de saúde.
- Medicamento.
- Profissional responsável.
- Tipo de movimentação.
- Quantidade.
- Motivo.
- Contraparte.
- Observação ou justificativa.
- Data e hora.
- Identificador da transferência, quando aplicável.
- Identificador da dispensação, quando aplicável.

Exemplo ilustrativo:

```json
[
  {
    "id": 101,
    "unidade_id": 1,
    "medicamento_id": 1,
    "usuario_id": 1,
    "transferencia_id": null,
    "dispensacao_id": null,
    "tipo": "entrada",
    "quantidade": 20,
    "observacao": "Recebimento de medicamentos",
    "criado_em": "2026-12-01T20:00:00.000Z",
    "motivo": "fornecimento",
    "contraparte": "Fornecedor fictício",
    "unidade": "Unidade de demonstração",
    "medicamento": "Dipirona",
    "profissional": "Administrador"
  }
]
```

Os registros anteriores à atualização podem apresentar motivo e contraparte nulos.

As movimentações automáticas de transferência e dispensação são identificadas por seus respectivos vínculos.

Não existem endpoints de edição ou exclusão direta das movimentações.

Correções de saldo devem ser registradas como novas movimentações.

## 10. Transferências

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /transferencias | Listar transferências | A, G, F |
| POST | /transferencias | Transferir medicamentos | A, G |

### Exemplo de transferência

POST /api/transferencias

```json
{
  "unidade_origem_id": 1,
  "unidade_destino_id": 2,
  "medicamento_id": 1,
  "quantidade": 5
}
```

Resposta: HTTP 201, contendo registro, saldo_origem e saldo_destino.

### Regras de negócio

- A origem e o destino devem ser diferentes.
- A quantidade deve ser inteira e positiva.
- A origem deve possuir saldo suficiente.
- O estoque da origem é reduzido.
- O estoque do destino é aumentado.
- As duas movimentações são registradas no histórico.
- A operação utiliza uma transação no PostgreSQL.
- As movimentações geradas possuem o identificador da transferência.

Os campos motivo e contraparte não precisam ser enviados neste endpoint.

A transferência continua funcionando independentemente da classificação das movimentações manuais.

## 11. Dispensações

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /dispensacoes | Listar dispensações | A, F |
| POST | /dispensacoes | Registrar dispensação | A, F |
| GET | /dispensacoes/:id/receita | Baixar receita anexada | A, F |

### Exemplo de dispensação

POST /api/dispensacoes

```json
{
  "paciente_nome": "Paciente fictício",
  "unidade_id": 1,
  "medicamento_id": 1,
  "quantidade": 2,
  "receita": {
    "tipo": "application/pdf",
    "base64": "CONTEUDO_DO_ARQUIVO_EM_BASE64"
  }
}
```

Resposta: HTTP 201, contendo o registro e o saldo atualizado.

O conteúdo Base64 apresentado é ilustrativo e deve ser substituído pelo conteúdo válido de um arquivo.

### Regras de negócio

- A receita é obrigatória.
- São permitidos arquivos PDF, PNG e JPEG.
- O tamanho máximo do arquivo é de 5 MB.
- O formato é validado pela assinatura do arquivo.
- A quantidade dispensada é descontada do estoque.
- O profissional responsável é identificado pela sessão.
- A dispensação gera uma movimentação de saída.
- A movimentação possui o identificador da dispensação.
- Os anexos são armazenados em backend/uploads/.

O endpoint de download retorna o arquivo, e não uma resposta JSON.

Os campos motivo e contraparte não precisam ser enviados neste endpoint.

## 12. Usuários

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /usuarios | Listar usuários | A |
| GET | /usuarios/:id | Consultar usuário | A |
| POST | /usuarios | Cadastrar usuário | A |
| PUT | /usuarios/:id | Atualizar usuário | A |
| DELETE | /usuarios/:id | Excluir usuário | A |

### Exemplo de cadastro

POST /api/usuarios

```json
{
  "nome": "Farmacêutico de demonstração",
  "email": "farmaceutico@farmanorte.test",
  "senha": "SENHA_FICTICIA",
  "perfil": "farmaceutico",
  "ativo": true
}
```

Resposta: HTTP 201, sem retornar o hash da senha.

Na atualização de usuário, a senha pode ser omitida para manter a senha existente.

## 13. Códigos de resposta HTTP

| Código | Significado |
| --- | --- |
| 200 | Operação realizada com sucesso |
| 201 | Registro criado |
| 204 | Operação concluída sem conteúdo |
| 400 | Dados inválidos |
| 401 | Autenticação necessária ou inválida |
| 403 | Perfil sem permissão |
| 404 | Registro ou rota não encontrada |
| 409 | Conflito de dados ou estoque insuficiente |
| 413 | Requisição acima do limite permitido |
| 429 | Excesso de tentativas de login |
| 500 | Erro interno do servidor |
| 503 | Banco de dados indisponível na verificação de saúde |

### Exemplo de erro

```json
{
  "erro": "Seu perfil não permite esta operação."
}
```

## 14. Segurança e integridade

- Autenticação por token.
- Controle de acesso baseado em perfis (RBAC).
- Hash de senhas com salt.
- Consultas SQL parametrizadas.
- Validação de dados no servidor.
- Transações para operações de estoque.
- Restrições de integridade no PostgreSQL.
- Tratamento centralizado de erros.
- Validação dos arquivos anexados.
- Limitação de tentativas de login.
- Validação da classificação das movimentações.
- Obrigatoriedade de justificativa.
- Registro do usuário responsável.
- Preservação do histórico por meio das operações disponibilizadas pela API.

## 15. Implementação da classificação

### Camada de validação

Arquivo:

backend/services/validation.js

A função manualMovement() verifica o tipo, o motivo, a contraparte e a justificativa.

### Camada de controle

Arquivo:

backend/controllers/operations.js

A função move() recebe os dados da requisição, executa as validações e coordena a transação.

### Camada de serviços

Arquivo:

backend/services/stock.js

A função change() atualiza o saldo do estoque.

A função movement() registra a movimentação e seus atributos de rastreabilidade.

### Banco de dados

A tabela movimentacoes recebeu dois novos atributos:

- motivo: VARCHAR(40).
- contraparte: VARCHAR(150).

Os novos campos permitem valores nulos no banco de dados para manter a compatibilidade com os registros históricos e as operações automáticas.

As regras de obrigatoriedade são implementadas pelo backend nas movimentações manuais.

### Fluxo da requisição

```mermaid
flowchart TD
    A[Frontend React] --> B[POST /api/movimentacoes]
    B --> C[Middleware de autenticacao]
    C --> D[Verificacao de perfil]
    D --> E[Controller move]
    E --> F[Validacao manualMovement]
    F --> G{Dados validos?}
    G -->|Nao| H[HTTP 400]
    G -->|Sim| I[Transacao PostgreSQL]
    I --> J[Verificar unidade e medicamento]
    J --> K[Atualizar saldo]
    K --> L[Registrar movimentacao]
    L --> M[Commit]
    M --> N[HTTP 201]
    I -. Falha .-> O[Rollback e resposta de erro]
```

## 16. Validação

### Validação de 30/11/2026

Foram aprovados quatro testes unitários e o teste automatizado de integração com a API e o PostgreSQL.

### Validação de 01/12/2026

Após a atualização da classificação das movimentações, foram realizados novos testes automatizados.

| Indicador | Resultado |
| --- | --- |
| Testes unitários executados | 5 |
| Testes unitários aprovados | 5 |
| Falhas | 0 |
| Verificações reportadas pela integração | 13 |
| Resultado da integração | Aprovado |

Foram verificadas a autenticação, as operações CRUD, as permissões, a rejeição de movimentações inválidas, as entradas classificadas, as saídas classificadas, os ajustes de inventário, as transferências, as dispensações, os anexos, os saldos finais, o histórico, o dashboard e o encerramento da sessão.

### Evidência de execução

```text
[OK] Autenticacao e acesso protegido
[OK] CRUD de medicamentos e cadastro de unidades
[OK] Controle de permissoes por perfil
[OK] Movimentacoes invalidas recusadas
[OK] Entrada classificada e origem registrada
[OK] Saida classificada e destino registrado
[OK] Bloqueio de saida com saldo insuficiente
[OK] Ajuste de inventario sem contraparte
[OK] Transferencia entre unidades
[OK] Dispensacao e download da receita
[OK] Saldos finais conferidos no PostgreSQL
[OK] Historico e rastreabilidade das movimentacoes
[OK] Dashboard e encerramento da sessao

INTEGRACAO APROVADA COM SUCESSO!
Registros ficticios preservados para auditoria.
```

## 17. Compatibilidade e limitações

A atualização não modificou os endereços dos endpoints existentes.

Entretanto, as requisições de movimentação manual anteriores à atualização precisam ser adaptadas para enviar os novos campos obrigatórios.

Os endpoints de transferência e dispensação mantêm seus formatos originais.

A classificação de saídas por vencimento, avaria, perda ou recolhimento representa o registro administrativo da ocorrência e a redução do estoque disponível.

O sistema não implementa atualmente:

- Controle individualizado de lotes.
- Identificação automática de datas de validade.
- Anexos de ocorrências de estoque.
- Aprovação de movimentações por setor.
- Estoque separado para quarentena.
- Confirmação de recebimento de transferências.

Os exemplos desta documentação utilizam dados fictícios. Os identificadores devem corresponder aos registros existentes no banco utilizado.

O FarmaNorte é um protótipo acadêmico e não está destinado ao uso clínico em produção sem avaliações adicionais.

---

Documentação acadêmica - FarmaNorte - UFAM/ICET - 2026.