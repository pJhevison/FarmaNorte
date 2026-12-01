# Testes e Validação - FarmaNorte

## 1. Objetivo

Validar o funcionamento das funcionalidades, a integração entre as camadas, as regras de negócio, os mecanismos de segurança e a rastreabilidade das movimentações do FarmaNorte.

Datas das validações:

- 30/11/2026: validação inicial da versão funcional.
- 01/12/2026: validação da atualização de rastreabilidade das movimentações.

## 2. Ambiente de testes

- Sistema operacional: Windows.
- Editor: Visual Studio Code.
- Backend: Node.js e Express.
- Frontend: React e Vite.
- Banco de dados: PostgreSQL 18.
- Versionamento: Git e GitHub.
- API: http://127.0.0.1:3000/api
- Frontend: http://127.0.0.1:5173/

Todos os testes foram realizados em ambiente acadêmico local, utilizando registros fictícios.

## 3. Estratégia de testes

A validação do sistema foi organizada nas seguintes categorias:

- Testes unitários.
- Testes de integração.
- Testes funcionais manuais.
- Verificação de sintaxe.
- Validação da conexão com o banco de dados.
- Compilação do frontend.
- Verificação das regras de segurança.
- Validação da migração do banco de dados.

## 4. Testes unitários

Ferramenta: executor nativo de testes do Node.js.

Arquivo:

backend/tests/core.test.js

Comando:

```bash
cd backend
npm test
```

### 4.1. Resultados de 30/11/2026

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

### 4.2. Resultados de 01/12/2026

Após a atualização do backend, foi acrescentado um teste unitário para validar as regras de classificação das movimentações manuais.

| Código | Teste | Resultado |
| --- | --- | --- |
| TU01 | Quantidades inteiras e positivas | Aprovado |
| TU02 | Normalização de e-mail e validação de perfil | Aprovado |
| TU03 | Hash salgado e verificação de senha | Aprovado |
| TU04 | Validação de anexo por assinatura | Aprovado |
| TU05 | Classificação das movimentações manuais e justificativa obrigatória | Aprovado |

### 4.3. Cenários do teste TU05

| Cenário | Resultado esperado |
| --- | --- |
| Entrada por fornecimento com dados completos | Aceitar |
| Saída por avaria com dados completos | Aceitar |
| Entrada com motivo de vencimento | Rejeitar |
| Saída manual com motivo de transferência | Rejeitar |
| Saída sem contraparte obrigatória | Rejeitar |
| Saída sem justificativa válida | Rejeitar |
| Movimentação com tipo inválido | Rejeitar |
| Ajuste de inventário sem contraparte | Aceitar |

Todos os cenários contemplados pelo teste TU05 foram aprovados.

### 4.4. Evidência de execução em 01/12/2026

```text
> farmanorte-backend@0.1.0 test
> node --test

✔ quantidades inteiras e positivas (1.4027ms)
✔ normaliza e-mail e valida perfil (0.2775ms)
✔ hash salgado e verificação (178.115ms)
✔ valida anexo por assinatura (0.5349ms)
✔ classifica movimentações manuais e exige justificativa (1.7244ms)

tests 5
suites 0
pass 5
fail 0
cancelled 0
skipped 0
todo 0
duration_ms 302.606
```

| Indicador | Resultado |
| --- | --- |
| Testes executados | 5 |
| Testes aprovados | 5 |
| Testes com falha | 0 |
| Testes ignorados | 0 |
| Taxa de aprovação | 100% |
| Tempo total | 302,606 ms |

## 5. Testes de integração

Arquivo:

backend/scripts/integration.js

Os testes de integração verificam o funcionamento conjunto da API REST, dos controllers, dos serviços, dos middlewares e do PostgreSQL.

Para executar os testes, o backend deve estar em funcionamento.

### Terminal 1

```bash
cd backend
npm start
```

### Terminal 2

```bash
cd backend
npm run test:integration
```

Também é possível executar diretamente:

```bash
node scripts/integration.js
```

O teste utiliza as credenciais administrativas configuradas no arquivo .env.

Os registros criados possuem dados fictícios e identificadores únicos.

O script deve ser executado exclusivamente em ambiente de demonstração, pois cria novos registros e preserva o histórico das operações.

### 5.1. Validação de 30/11/2026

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

### 5.2. Validação de 01/12/2026

O script de integração foi atualizado para contemplar as novas regras de negócio relacionadas às movimentações manuais.

| Código | Verificação | Resultado |
| --- | --- | --- |
| TI01 | Autenticação e acesso protegido | Aprovado |
| TI02 | CRUD de medicamentos e cadastro de unidades | Aprovado |
| TI03 | Controle de permissões por perfil | Aprovado |
| TI04 | Recusa de movimentações inválidas | Aprovado |
| TI05 | Entrada classificada e registro da origem | Aprovado |
| TI06 | Saída classificada e registro da contraparte | Aprovado |
| TI07 | Bloqueio de saída com saldo insuficiente | Aprovado |
| TI08 | Ajuste de inventário sem contraparte | Aprovado |
| TI09 | Transferência entre unidades | Aprovado |
| TI10 | Dispensação e download da receita | Aprovado |
| TI11 | Conferência dos saldos finais no PostgreSQL | Aprovado |
| TI12 | Histórico e rastreabilidade das movimentações | Aprovado |
| TI13 | Dashboard e encerramento da sessão | Aprovado |

A tabela representa os treze grupos de verificações reportados pelo script de integração, e não treze testes unitários independentes.

A numeração desta tabela corresponde à versão atualizada do script.

## 6. Cenário de integração do estoque

O teste cria duas unidades de saúde fictícias e um medicamento de demonstração.

As operações são realizadas utilizando esses registros, sem modificar os saldos dos medicamentos anteriormente cadastrados.

### 6.1. Dados utilizados

| Informação | Valor |
| --- | --- |
| Unidade de origem | Teste origem, Itacoatiara |
| Unidade de destino | Teste destino, Manaus |
| Medicamento | Medicamento fictício com identificador único |
| Concentração | 100 mg |
| Apresentação | Comprimido |
| Saldo inicial | 0 unidades |
| Perfil responsável pelas movimentações | Administrador |
| Perfil responsável pela dispensação | Farmacêutico de teste |

### 6.2. Operações realizadas

| Etapa | Operação | Quantidade | Saldo origem | Saldo destino |
| --- | --- | --- | --- | --- |
| 1 | Saldo inicial | 0 | 0 | 0 |
| 2 | Entrada por fornecimento | +20 | 20 | 0 |
| 3 | Saída por avaria | -2 | 18 | 0 |
| 4 | Ajuste de inventário | +2 | 20 | 0 |
| 5 | Transferência | 5 | 15 | 5 |
| 6 | Dispensação | -2 | 13 | 5 |

### 6.3. Representação do fluxo

```mermaid
flowchart TD
    A[Saldo inicial: 0] --> B[Entrada por fornecimento: +20]
    B --> C[Saldo: 20]
    C --> D[Saida por avaria: -2]
    D --> E[Saldo: 18]
    E --> F[Ajuste de inventario: +2]
    F --> G[Saldo: 20]
    G --> H[Transferencia de 5 unidades]
    H --> I[Origem: 15 unidades]
    H --> J[Destino: 5 unidades]
    I --> K[Dispensacao: -2]
    K --> L[Origem: 13 unidades]
```

### 6.4. Resultados finais

| Estoque | Esperado | Obtido | Resultado |
| --- | --- | --- | --- |
| Unidade de origem | 13 | 13 | Aprovado |
| Unidade de destino | 5 | 5 | Aprovado |
| Total disponível | 18 | 18 | Aprovado |
| Registros de movimentação | 6 | 6 | Aprovado |

Os resultados foram verificados por asserções automatizadas sobre os dados retornados pela API após as operações no PostgreSQL.

## 7. Validação das novas regras de negócio

### 7.1. Movimentações inválidas

| Cenário | HTTP esperado | Resultado |
| --- | --- | --- |
| Movimentação sem motivo | 400 | Aprovado |
| Entrada por vencimento | 400 | Aprovado |
| Movimentação sem contraparte obrigatória | 400 | Aprovado |
| Movimentação sem justificativa | 400 | Aprovado |
| Saída com quantidade superior ao saldo | 409 | Aprovado |
| Transferência superior ao saldo | 409 | Aprovado |
| Farmacêutico tentando registrar movimentação manual | 403 | Aprovado |
| Acesso protegido sem autenticação | 401 | Aprovado |

O saldo final e a quantidade de movimentações registradas também foram conferidos para verificar que as operações rejeitadas não produziram alterações indevidas no cenário testado.

### 7.2. Movimentações válidas

| Cenário | HTTP esperado | Resultado |
| --- | --- | --- |
| Entrada por fornecimento | 201 | Aprovado |
| Saída por avaria | 201 | Aprovado |
| Ajuste de inventário sem contraparte | 201 | Aprovado |
| Transferência entre unidades | 201 | Aprovado |
| Dispensação com receita válida | 201 | Aprovado |
| Consulta do histórico | 200 | Aprovado |
| Download da receita | 200 | Aprovado |

### 7.3. Validação da rastreabilidade

O teste verifica se os novos campos são armazenados e recuperados corretamente.

| Informação | Resultado |
| --- | --- |
| Motivo da entrada | Aprovado |
| Origem do fornecimento | Aprovado |
| Justificativa da entrada | Aprovado |
| Motivo da saída | Aprovado |
| Contraparte da saída | Aprovado |
| Justificativa da saída | Aprovado |
| Contraparte nula no ajuste de inventário | Aprovado |
| Vínculo das movimentações com a transferência | Aprovado |
| Vínculo da movimentação com a dispensação | Aprovado |
| Quantidade total de registros no histórico | Aprovado |

### 7.4. Quantidade de registros no histórico

| Operação | Registros gerados |
| --- | --- |
| Entrada por fornecimento | 1 |
| Saída por avaria | 1 |
| Ajuste de inventário | 1 |
| Transferência | 2 |
| Dispensação | 1 |
| Total | 6 |

A transferência gera dois registros porque reduz o saldo da unidade de origem e aumenta o saldo da unidade de destino.

A dispensação gera um registro de saída vinculado à operação.

## 8. Evidência de execução da integração

Execução realizada em 01/12/2026:

```text
> farmanorte-backend@0.1.0 test:integration
> node scripts/integration.js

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

Resultado geral: aprovado.

## 9. Testes funcionais manuais

### 9.1. Validação inicial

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

### 9.2. Validação da interface atualizada

Em 01/12/2026, foi atualizado o componente:

frontend/src/pages/Operations.jsx

O componente passou a apresentar:

- Seleção do tipo de movimentação.
- Seleção de motivos compatíveis com o tipo.
- Campo dinâmico de origem, destino ou local da ocorrência.
- Justificativa obrigatória.
- Histórico com as informações de rastreabilidade.
- Identificação de transferências e dispensações.
- Identificação de registros antigos não classificados.

O responsável pelo desenvolvimento confirmou o funcionamento da interface atualizada em ambiente local.

A confirmação foi registrada durante o desenvolvimento, sem apresentação de evidências individuais de todos os cenários visuais.

### 9.3. Roteiro complementar de testes manuais

| Código | Cenário | Resultado esperado |
| --- | --- | --- |
| TF08 | Abrir formulário de movimentação | Formulário apresentado |
| TF09 | Selecionar entrada | Motivos de entrada disponíveis |
| TF10 | Selecionar saída | Motivos de saída disponíveis |
| TF11 | Alterar o tipo da movimentação | Motivo anterior reiniciado |
| TF12 | Selecionar fornecimento | Campo de origem apresentado |
| TF13 | Selecionar vencimento | Campo de destino apresentado |
| TF14 | Selecionar ajuste de inventário | Campo contraparte ocultado |
| TF15 | Tentar registrar sem justificativa | Operação impedida |
| TF16 | Consultar histórico atualizado | Novas informações apresentadas |
| TF17 | Consultar registro anterior à atualização | Registro preservado |

Este roteiro documenta cenários complementares de verificação visual. Não representa evidência de execução individual de todos os itens.

## 10. Validação da conexão com o banco

Endpoint utilizado:

```http
GET /api/health
```

Resultado da validação inicial:

```text
sistema    FarmaNorte
status     online
banco      online
```

A conexão entre o backend e o PostgreSQL foi estabelecida utilizando o usuário farmanorte_app.

A execução bem-sucedida do teste de integração de 01/12/2026 confirmou novamente o funcionamento da comunicação entre a API e o banco de dados.

## 11. Verificação de sintaxe

Os arquivos JavaScript modificados foram verificados utilizando a opção --check do Node.js.

Comandos:

```bash
cd backend

node --check services/validation.js
node --check services/stock.js
node --check controllers/operations.js
node --check scripts/integration.js
```

| Arquivo | Resultado |
| --- | --- |
| services/validation.js | Aprovado |
| services/stock.js | Aprovado |
| controllers/operations.js | Aprovado |
| scripts/integration.js | Aprovado |

Nenhum erro de sintaxe foi apresentado pelos comandos de verificação.

## 12. Build do frontend

Comando:

```bash
cd frontend
npm run build
```

### 12.1. Evidência de execução em 30/11/2026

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

### 12.2. Atualização de 01/12/2026

Após a atualização do componente Operations.jsx, o funcionamento da interface foi confirmado pelo responsável pelo desenvolvimento.

A saída completa de uma nova execução do comando npm run build não foi registrada nas evidências disponíveis desta atualização.

Por esse motivo, os valores de tamanho dos arquivos e tempo de compilação permanecem referentes à validação de 30/11/2026.

## 13. Validação da migração do banco de dados

Em 01/12/2026, foi realizada uma atualização incremental na tabela movimentacoes.

### 13.1. Backup

Antes da atualização, foi criado um backup utilizando a ferramenta pg_dump.

Comando equivalente:

```bash
pg_dump -h 127.0.0.1 -U postgres -d farmanorte -F c -f farmanorte_antes_atualizacao.backup
```

Informações verificadas:

| Informação | Resultado |
| --- | --- |
| Nome | farmanorte_antes_atualizacao.backup |
| Data | 01/12/2026 |
| Horário | 16:03 |
| Tamanho | 25.266 bytes |
| Local | Pasta Documents, fora do repositório |
| Existência do arquivo | Confirmada |

Não foi realizado um teste de restauração do backup nas evidências registradas.

### 13.2. Script de migração

Arquivo:

database/upgrade_movimentacoes.sql

```sql
BEGIN;

ALTER TABLE movimentacoes
    ADD COLUMN IF NOT EXISTS motivo VARCHAR(40),
    ADD COLUMN IF NOT EXISTS contraparte VARCHAR(150);

COMMIT;
```

Comando de execução:

```bash
psql -h 127.0.0.1 -U postgres -d farmanorte -v ON_ERROR_STOP=1 -f database/upgrade_movimentacoes.sql
```

### Evidência de execução

```text
BEGIN
ALTER TABLE
COMMIT
```

Resultado: migração aprovada.

### 13.3. Verificação dos novos atributos

Consulta utilizada:

```sql
SELECT
    column_name,
    data_type,
    character_maximum_length
FROM information_schema.columns
WHERE table_schema = 'public'
    AND table_name = 'movimentacoes'
    AND column_name IN ('motivo', 'contraparte');
```

Resultado obtido:

```text
 column_name |     data_type     | character_maximum_length
-------------+-------------------+--------------------------
 contraparte | character varying |                      150
 motivo      | character varying |                       40
(2 rows)
```

| Campo | Tipo esperado | Tipo obtido | Resultado |
| --- | --- | --- | --- |
| motivo | VARCHAR(40) | VARCHAR(40) | Aprovado |
| contraparte | VARCHAR(150) | VARCHAR(150) | Aprovado |

A migração adicionou os dois atributos sem utilizar comandos de exclusão de registros ou recriação das tabelas.

## 14. Verificações de segurança

- Validação de senhas utilizando hash com salt.
- Controle de acesso baseado em perfis.
- Validação de quantidades.
- Validação da assinatura dos anexos.
- Credenciais excluídas do versionamento.
- Pasta de receitas excluída do versionamento.
- Utilização de uma conta específica para acesso ao PostgreSQL.
- Validação das informações no backend.
- Bloqueio de movimentações incompatíveis com o tipo.
- Obrigatoriedade de justificativa.
- Bloqueio de saídas com saldo insuficiente.
- Identificação do usuário responsável pelas operações.
- Utilização de transações para atualização de estoque e registro do histórico.

Essas verificações não representam uma auditoria completa de segurança ou um teste de invasão.

## 15. Comparativo das validações

| Indicador | 30/11/2026 | 01/12/2026 |
| --- | --- | --- |
| Testes unitários | 4 | 5 |
| Testes unitários aprovados | 4 | 5 |
| Falhas nos testes unitários | 0 | 0 |
| Taxa de aprovação dos testes unitários | 100% | 100% |
| Grupos de funcionalidades ou verificações de integração reportados | 8 | 13 |
| Resultado da integração | Aprovado | Aprovado |
| Classificação das movimentações | Não implementada | Implementada |
| Justificativa obrigatória | Não implementada | Implementada |
| Registro da contraparte | Não implementado | Implementado |

## 16. Matriz de rastreabilidade dos testes

| Requisito ou funcionalidade | Teste relacionado | Resultado |
| --- | --- | --- |
| RF01 - Autenticação e encerramento de sessão | TI01 e TI13 | Aprovado |
| RF02 - Cadastro de unidades | TI02 | Aprovado |
| RF03 - Cadastro de medicamentos | TI02 | Aprovado |
| RF04 - Controle de estoque | TI05, TI06, TI08 e TI11 | Aprovado |
| RF05 - Movimentações classificadas | TU05, TI04, TI05, TI06 e TI08 | Aprovado |
| RF06 - Alertas de estoque baixo | Consulta ao dashboard e roteiro manual | Validação parcial |
| RF07 - Dashboard | TI13 | Aprovado |
| RF08 - Transferências | TI09 | Aprovado |
| RF09 - Histórico de movimentações | TI12 | Aprovado |
| RF10 - Dispensações com receita | TI10 | Aprovado |
| RF11 - Gerenciamento de usuários | TI03 | Validação parcial |

A numeração dos requisitos segue o arquivo Docs/MODELAGEM.md.

A validação parcial indica que os testes disponíveis não abrangem todos os comportamentos possíveis da funcionalidade.

## 17. Versionamento da atualização

As alterações foram registradas em commits separados na branch develop.

| Commit | Descrição |
| --- | --- |
| 6c670d6 | feat(database): adiciona campos de rastreabilidade das movimentacoes |
| c27a250 | feat(backend): implementa classificacao e validacao das movimentacoes |
| a10106f | feat(frontend): adiciona classificacao e rastreabilidade das movimentacoes |
| 77c2e0e | test: valida rastreabilidade das movimentacoes e integridade do estoque |

Os quatro commits foram enviados com sucesso ao repositório remoto.

Ao finalizar o commit dos testes, o Git apresentou:

```text
On branch develop
Your branch is up to date with 'origin/develop'.

nothing to commit, working tree clean
```

## 18. Limitações dos testes

Os testes foram realizados em ambiente local com dados fictícios.

Não foram realizados testes específicos de:

- Carga com grande quantidade de usuários simultâneos.
- Desempenho em ambiente de produção.
- Testes de invasão.
- Recuperação completa de desastres.
- Restauração do backup.
- Cobertura automatizada de todos os componentes React.
- Compatibilidade com todos os navegadores e dispositivos.
- Conformidade clínica e regulatória.
- Controle de lotes e validade.
- Fluxos de aprovação por setor.
- Estoque em quarentena.

As funcionalidades ainda não implementadas não devem ser consideradas aprovadas ou validadas.

## 19. Conclusão

Os testes realizados apresentaram resultados satisfatórios nos cenários avaliados.

A versão inicial, validada em 30/11/2026, apresentou quatro testes unitários aprovados e integração funcional entre a interface React, a API REST desenvolvida com Express e o PostgreSQL.

Após a atualização de 01/12/2026, foram aprovados cinco testes unitários, sem falhas, e treze grupos de verificações reportados pelo script de integração.

Os resultados confirmaram, nos cenários testados:

- Classificação das movimentações manuais.
- Registro da origem, destino ou local da ocorrência.
- Obrigatoriedade da justificativa.
- Rejeição de movimentações inválidas.
- Bloqueio de operações com saldo insuficiente.
- Ajustes de inventário.
- Persistência das informações de rastreabilidade.
- Funcionamento das transferências.
- Funcionamento das dispensações.
- Integridade dos saldos finais.
- Controle de acesso por perfil.

No cenário automatizado, o estoque final apresentou 13 unidades na origem e 5 unidades no destino, com seis registros de movimentação no histórico.

Os resultados demonstram a viabilidade funcional do protótipo acadêmico em ambiente local, sem representar uma certificação de segurança ou de adequação ao uso clínico em produção.

Todos os dados utilizados nos testes devem ser fictícios.

---

FarmaNorte - UFAM/ICET - 2026.