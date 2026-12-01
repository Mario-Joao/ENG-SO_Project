# Sprint 2 (28/11/2026 a 01/12/2026)

## 1. Planeamento da Sprint (Sprint Planning)
* **Meta da Sprint (Sprint Goal):** Entregar o módulo funcional de gestão de turnos, classes, turmas e registo de alunos com persistência local no navegador e base inicial de dados fictícios.
* **Itens Seleccionados do Backlog:**
  * **Issue #7:** Dados fictícios iniciais de alunos, turmas e utilizadores (`dados/dados_ficticios.json`).
  * **Issue #2:** Gestão de turnos, classes, turmas e registo de alunos (`app.js`, `turmas.html`, `turmas.js`, `validacao_turmas.js`, `style.css`).
* **Divisão de Responsabilidades (Equilíbrio 33% / 33% / 33%):**
  * **Product Owner:** Gestão do Backlog/Kanban, interface HTML/CSS (`turmas.html`, `style.css`) e validação na Sprint Review.
  * **Developer:** Estrutura de dados fictícios (`dados/dados_ficticios.json`) e regras de validação de negócio (`validacao_turmas.js`).
  * **Scrum Master:** Integração do painel (`app.js`), lógica de persistência em `localStorage` e filtros (`turmas.js`), coordenação de merges e encerramento da Sprint.

## 2. Registo Diário (Daily Scrum)
* **28/11/2026:** Definição da meta da Sprint 2, critérios de aceitação das Issues #2 e #7 e arquitectura de ficheiros para evitar conflitos de código.
* **29/11/2026:** Estruturação do modelo de dados fictícios (turnos, turmas e alunos) e desenho do formulário e tabela responsiva.
* **30/11/2026:** Implementação das regras de validação de campos e duplicados, ligação do cartão *Turmas e Alunos* no painel e persistência em `localStorage`.
* **01/12/2026:** Revisão cruzada dos Pull Requests, integração sequencial na `main`, testes funcionais e encerramento formal com etiqueta `sprint-2`.

## 3. Revisão da Sprint (Sprint Review)
* **Incremento Entregue:**
  * Navegação directa do painel (`dashboard.html`) para o módulo de gestão (`turmas.html`) protegida por sessão activa.
  * Carregamento automático da base inicial de dados fictícios (2 turnos, 3 turmas e 6 alunos) respeitando a Lei n.º 22/11.
  * Cadastro de novas turmas e novos alunos com validação contra campos vazios e números de processo duplicados.
  * Listagem tabular responsiva com filtros dinâmicos por turno e por turma e persistência em `localStorage`.
* **Validação do Product Owner:** Critérios de aceitação das Issues #2 e #7 cumpridos; acessibilidade (WCAG 2.2) e responsividade verificadas.

## 4. Retrospectiva e Medidas de Fluxo (Kanban)
* **O que correu bem:** Separação clara de ficheiros por papel (`dados_ficticios.json` + `validacao_turmas.js`, `turmas.html` + `style.css`, `app.js` + `turmas.js`) eliminou conflitos de merge e equilibrou a carga da equipa.
* **O que pode melhorar:** Antecipar a abertura dos Pull Requests para o penúltimo dia da sprint para evitar concentração de revisões nas horas finais.
* **Métricas Kanban da Sprint 2:**
  * **WIP (Work In Progress) máximo registado:** 3 itens simultâneos (dentro do limite acordado de WIP ≤ 3).
  * **Débito (Throughput):** 2 Issues concluídas na Sprint (`#7` e `#2`).
  * **Idade máxima dos itens em curso (Work Item Age):** 4 dias (28/11 a 01/12).
  * **Tempo de ciclo médio (Cycle Time):** ~3,5 dias por item concluído.