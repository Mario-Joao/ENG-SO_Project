# Sprint 3 (02/12/2026 a 05/12/2026 — Semanas Simuladas 5 e 6)

## 1. Planeamento da Sprint (Sprint Planning — 02/12/2026)
* **Objectivo da Sprint (Sprint Goal):** Reestruturar a interface da aplicação numa SPA modular responsiva, elaborar o modelo conceptual de dados e entregar o módulo de registo de ocorrências escolares com persistência local.
* **Itens Seleccionados do Backlog:**
  * **Issue #3:** Refatoração da interface (`index.html`, `style.css`, `app.js`), modelo conceptual de dados e módulo de Ocorrências Escolares.
* **Divisão de Responsabilidades:**
  * **Product Owner (Delcia):** Elaboração do modelo conceptual de dados (entidades e relacionamentos), validação da interface e representação do Coordenador de Turno.
  * **Developer (Realdino):** Reestruturação da arquitectura SPA (`index.html`, `style.css`, `app.js`) e persistência em `localStorage` (`cadernetaDigital_v1`).
  * **Scrum Master (Mário):** Alinhamento do quadro Kanban e das Issues, revisão de código (PRs e commits), coordenação da integração e registo formal dos artefactos da Sprint.

## 2. Registo Diário (Daily Scrum)

### Semana Simulada 5 (02/12 e 03/12/2026)
* **02/12/2026:**
  * *Product Owner:* Analisei os cenários de utilização do enunciado e iniciei o levantamento das entidades do modelo conceptual.
  * *Developer:* Avaliei a estrutura anterior e propus consolidar os módulos numa interface única com barra lateral (`index.html`, `style.css`, `app.js`).
  * *Scrum Master:* Alinhei a meta da Sprint 3 no quadro Kanban e verifiquei o cumprimento do limite de trabalho em curso (WIP ≤ 3).
* **03/12/2026:**
  * *Product Owner:* Concluí o esboço do modelo conceptual ligando Turma, Aluno, Encarregado, Ocorrência, Medida, Contacto e Reunião.
  * *Developer:* Desenvolvi o novo layout completo com dashboard, modais reutilizáveis, tabelas e persistência em `localStorage`.
  * *Scrum Master:* Documentei a divisão de tarefas da equipa e orientei o alinhamento entre o modelo de dados e os entregáveis do Lab #02.

### Semana Simulada 6 (04/12 e 05/12/2026)
* **04/12/2026:**
  * *Product Owner:* Apresentei o modelo conceptual à equipa para integração na pasta `docs/`.
  * *Developer:* Integrei os novos ficheiros `index.html`, `style.css` e `app.js` no repositório com o módulo de ocorrências funcional.
  * *Scrum Master:* Orientei a equipa sobre a obrigatoriedade de ramos e Pull Requests e solicitei o ajuste para múltiplos alunos/testemunhas nas ocorrências.
* **05/12/2026:**
  * *Product Owner:* Submeti o modelo conceptual via Pull Request (`docs/`), validado e integrado na branch principal.
  * *Developer:* Validei a estrutura da nova SPA e os registos de ocorrências no navegador.
  * *Scrum Master:* Revi o commit da nova interface, integrei o PR do modelo conceptual, fechei o registo da Sprint 3 e criei a etiqueta `sprint-3`.

## 3. Revisão da Sprint (Sprint Review — 05/12/2026)
* **Incremento Demonstrado:**
  * Nova interface SPA responsiva (`index.html` e `style.css`) com menu lateral, pesquisa global e dashboard dinâmico.
  * Módulo de Ocorrências Escolares (`app.js`) com criação, edição, eliminação, indicadores por tipo e persistência em `localStorage`.
  * Modelo conceptual de dados da Caderneta Digital elaborado pelo Product Owner e integrado em `docs/`.
* **Retorno / Validação:** Interface e modelo de dados validados pela equipa; registado como melhoria imediata para a Sprint 4 o suporte a múltiplos alunos/testemunhas numa ocorrência e a reintegração da tela de autenticação por perfil.

## 4. Retrospectiva e Medidas de Fluxo (Kanban)
* **O que correu bem:** A nova arquitectura modular unificou todos os ecrãs da Caderneta Digital num único fluxo intuitivo e o modelo conceptual clarificou todas as relações entre entidades.
* **O que pode melhorar / Desafio a vigiar:** Durante a refatoração da interface, ocorreu um envio directo para o ramo `main` sem Pull Request prévio. A equipa detectou o desvio, registou a revisão directamente no commit e reforçou a regra de que todas as alterações seguintes passam obrigatoriamente por `branch` e `Pull Request` antes do merge.
* **Contribuições e Revisões na Sprint 3:**
  * **Product Owner:** Modelo conceptual de dados submetido via Pull Request.
  * **Developer:** Implementação da nova interface (`index.html`, `style.css`, `app.js`).
  * **Scrum Master:** Revisão de código no commit da SPA, revisão e merge do PR do modelo conceptual, documentação `sprints/sprint-3.md` e lançamento da tag `sprint-3`.
* **Medidas de Fluxo (Kanban — Fecho a 05/12/2026):**
  * **WIP máximo registado:** 2 itens simultâneos (dentro do limite WIP ≤ 3).
  * **Débito (Throughput):** 1 Issue principal concluída (`#3`).
  * **Idade máxima dos itens em curso (Work Item Age):** 4 dias (02/12 a 05/12).
  * **Tempo de ciclo (Cycle Time):** 4 dias.