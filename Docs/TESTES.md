# Testes e Validação - FarmaNorte

## 1. Objetivo

Validar o funcionamento das funcionalidades, a integração entre as camadas, as regras de negócio e os mecanismos de segurança do FarmaNorte.

Data da validação: 30/11/2026.

## 2. Ambiente de testes

- Sistema operacional: Windows.
- Editor: Visual Studio Code.
- Backend: Node.js e Express.
- Frontend: React e Vite.
- Banco de dados: PostgreSQL 18.
- API: http://127.0.0.1:3000/api
- Frontend: http://127.0.0.1:5173/

## 3. Testes unitários

Ferramenta: executor nativo de testes do Node.js.

Comando:

```bash
npm test
```

### Resultados

| Código | Teste | Resultado |
| --- | --- | --- |
| TU01 | Quantidades inteiras e positivas | Aprovado |
| TU02 | Normalização de e-mail e validação de perfil | Aprovado |
| TU03 | Hash salgado e verificação de senha | Aprovado |
| TU04 | Validação de anexo por assinatura | Aprovado |

### Evidência de execução

```text
tests 4
suites 0
pass 4
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 251.928
```

Total de testes: 4.

Taxa de aprovação: 100%.

## 4. Testes de integração

Comando utilizado durante a validação:

```bash
node scripts/integration.js
```

Comando disponível no package.json:

```bash
npm run test:integration
```

### Funcionalidades validadas

| Código | Funcionalidade | Resultado |
| --- | --- | --- |
| TI01 | Autenticação de usuários | Aprovado |
| TI02 | Operações CRUD | Aprovado |
| TI03 | Controle de acesso por perfil (RBAC) | Aprovado |
| TI04 | Controle de estoque | Aprovado |
| TI05 | Transferência de medicamentos | Aprovado |
| TI06 | Dispensação de medicamentos | Aprovado |
| TI07 | Anexo de receitas | Aprovado |
| TI08 | Encerramento de sessão | Aprovado |

### Evidência de execução

```text
Integração aprovada: login, CRUD, RBAC, estoque,
transferência, dispensação, anexo e logout.
Registros fictícios preservados.
```

Os testes foram realizados utilizando a API REST e o banco de dados PostgreSQL em execução.

## 5. Testes funcionais manuais

| Código | Cenário | Resultado |
| --- | --- | --- |
| TF01 | Acesso à tela de login | Aprovado |
| TF02 | Autenticação do administrador | Aprovado |
| TF03 | Carregamento do dashboard | Aprovado |
| TF04 | Listagem de medicamentos | Aprovado |
| TF05 | Cadastro de medicamento | Aprovado |
| TF06 | Edição de medicamento | Aprovado |
| TF07 | Exclusão de medicamento de teste | Aprovado |

Durante os testes manuais, foi cadastrado um medicamento de demonstração, Ibuprofeno, posteriormente atualizado e excluído.

## 6. Validação da conexão com o banco

Endpoint utilizado:

```http
GET /api/health
```

Resultado:

```text
sistema    FarmaNorte
status     online
banco      online
```

A conexão entre o backend e o PostgreSQL foi estabelecida utilizando o usuário farmanorte_app.

## 7. Build do frontend

Comando:

```bash
npm run build
```

### Evidência de execução

```text
vite v8.3.8 building client environment for production...
26 modules transformed.

dist/index.html                  0.40 kB
dist/login.html                  0.41 kB
dist/assets/main-DjK58n9l.css   10.76 kB
dist/assets/main-BXwm7o1o.js   245.76 kB

built in 184ms
```

Resultado: aprovado, sem erros de compilação.

## 8. Verificações de segurança

- Validação de senhas utilizando hash com salt.
- Controle de acesso baseado em perfis.
- Validação de quantidades.
- Validação da assinatura dos anexos.
- Credenciais excluídas do versionamento.
- Pasta de receitas excluída do versionamento.
- Utilização de uma conta específica para acesso ao PostgreSQL.

## 9. Conclusão

Os testes realizados apresentaram resultados satisfatórios nos cenários avaliados.

O FarmaNorte demonstrou funcionamento integrado entre a interface React, a API REST desenvolvida com Express e o banco de dados PostgreSQL.

Os resultados comprovam a viabilidade funcional do protótipo acadêmico em ambiente local, sem representar uma certificação de segurança ou de adequação ao uso clínico em produção.

Todos os dados utilizados nos testes devem ser fictícios.

---

FarmaNorte - UFAM/ICET - 2026.
