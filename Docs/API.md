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
| POST | /movimentacoes | Registrar entrada ou saída | A, G |

### Exemplo de entrada

```json
{
  "unidade_id": 1,
  "medicamento_id": 1,
  "quantidade": 20,
  "tipo": "entrada",
  "observacao": "Reposição de estoque"
}
```

O campo tipo aceita entrada ou saida.

Resposta: HTTP 201, contendo o registro e o saldo atualizado.

## 10. Transferências

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /transferencias | Listar transferências | A, G, F |
| POST | /transferencias | Transferir medicamentos | A, G |

### Exemplo de transferência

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

## 11. Dispensações

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /dispensacoes | Listar dispensações | A, F |
| POST | /dispensacoes | Registrar dispensação | A, F |
| GET | /dispensacoes/:id/receita | Baixar receita anexada | A, F |

### Exemplo de dispensação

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
- Os anexos são armazenados em backend/uploads/.

O endpoint de download retorna o arquivo, e não uma resposta JSON.

## 12. Usuários

| Método | Endpoint | Finalidade | Acesso |
| --- | --- | --- | --- |
| GET | /usuarios | Listar usuários | A |
| GET | /usuarios/:id | Consultar usuário | A |
| POST | /usuarios | Cadastrar usuário | A |
| PUT | /usuarios/:id | Atualizar usuário | A |
| DELETE | /usuarios/:id | Excluir usuário | A |

### Exemplo de cadastro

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

## 15. Validação

Em 30/11/2026, foram aprovados quatro testes unitários e o teste automatizado de integração com a API e o PostgreSQL.

Os exemplos desta documentação utilizam dados fictícios. Os identificadores devem corresponder aos registros existentes no banco utilizado.

Documentação acadêmica - FarmaNorte - UFAM/ICET - 2026.