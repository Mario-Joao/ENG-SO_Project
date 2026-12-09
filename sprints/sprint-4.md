Sprint 4 (06/12/2026 a 09/12/2026 — Semanas Simuladas 7 e 8)

1. Planeamento da Sprint (Sprint Planning — 06/12/2026)

Objectivo da Sprint (Sprint Goal): Evoluir o módulo de ocorrências e medidas disciplinares para suportar múltiplos alunos envolvidos, testemunhas e vínculo directo entre ocorrências e medidas, alinhando a documentação da estrutura de dados.

Itens Seleccionados do Backlog:

Issue #4: Associação de múltiplos alunos e testemunhas nas ocorrências, vínculo de medidas por aluno/ocorrência, controlo de estado (Pendente / Em acompanhamento / Concluída) e documentação do modelo de dados (docs/modelo_dados.md).

Divisão de Responsabilidades:

Product Owner (Délcia): Documentação da estrutura de dados (docs/modelo_dados.md) mapeando as entidades do modelo conceptual para as listas do app.js e validação funcional da interface.

Developer (Realdino): Actualização do app.js para permitir múltiplos alunos e testemunhas nas ocorrências e associação de medidas disciplinares por ocorrência/aluno.

Scrum Master (Mário): Actualização da Issue #4 e do quadro Kanban (WIP ≤ 3), revisão de código nos Pull Requests, registo da Sprint 4 (sprints/sprint-4.md) e fecho com git tag sprint-4.

2. Registo Diário (Daily Scrum)

Semana Simulada 7 (06/12 e 07/12/2026)

06/12/2026:

Product Owner (Délcia): Revisei os requisitos dos Módulos 3 e 4 do enunciado para garantir que o registo de ocorrências e medidas cobre todos os cenários do Coordenador de Turno.

Developer (Realdino): Analisei a estrutura de formulários dinâmicos (formDefinitions) no app.js para planear a selecção múltipla de alunos.

Scrum Master (Mário): Iniciei o ciclo da Sprint 4 e alinhei as prioridades técnicas sobre a nova base SPA.

07/12/2026:

Product Owner (Délcia): Mapeei as 8 colecções armazenadas no localStorage (cadernetaDigital_v1) com o modelo conceptual elaborado na Sprint 3.

Developer (Realdino): Testei a edição e actualização de estados no módulo de medidas disciplinares (Pendente, Em acompanhamento, Concluída).

Scrum Master (Mário): Monitorizei o quadro Kanban e reforcei o uso obrigatório de branches e Pull Requests para todas as entregas da sprint.

Semana Simulada 8 (08/12 e 09/12/2026)

08/12/2026:

Product Owner (Délcia): Redigi o levantamento detalhado dos campos de cada entidade para o ficheiro docs/modelo_dados.md.

Developer (Realdino): Adaptei o formulário de ocorrências para suportar múltiplos alunos envolvidos e o registo de testemunhas/intervenientes.

Scrum Master (Mário): Revi o progresso das tarefas com a equipa e preparei os guias operacionais de fecho da Sprint 4.

09/12/2026:

Product Owner (Délcia): Submeti docs/modelo_dados.md via Pull Request, validei os fluxos no navegador e revi os Pull Requests dos colegas.

Developer (Realdino): Submeti as melhorias de ocorrências e medidas no app.js via Pull Request e revi os PRs da equipa.

Scrum Master (Mário): Actualizei a Issue #4, revi e integrei os Pull Requests na main, subi sprints/sprint-4.md e lancei a etiqueta sprint-4.

3. Revisão da Sprint (Sprint Review — 09/12/2026)

Incremento Demonstrado:

Formulário de Ocorrências Escolares actualizado no app.js com suporte a múltiplos alunos envolvidos e campo dedicado para testemunhas.

Módulo de Medidas Disciplinares ligado às ocorrências e alunos, com actualização rápida de estado (Pendente, Em acompanhamento, Concluída).

Documentação docs/modelo_dados.md detalhando todas as listas persistidas em localStorage.

Retorno / Validação: Fluxo completo validado pela Product Owner no navegador. Para a Sprint 5 (10/12 a 13/12), ficam definidos o ecrã de autenticação por perfil, o histórico individual consolidado do aluno e os entregáveis finais (Diagrama de Casos de Uso, processo.md e README.md).

4. Retrospectiva e Medidas de Fluxo (Kanban)

O que correu bem: A divisão clara de dependências entre código (app.js), documentação (docs/modelo_dados.md) e gestão permitiu integrar todas as entregas por Pull Request dentro do prazo.

O que pode melhorar: Iniciar os Pull Requests logo nos primeiros dias da sprint para evitar concentração de revisões no último dia.

Contribuições e Revisões na Sprint 4:

Product Owner (Délcia): Criação de docs/modelo_dados.md via PR e revisão dos PRs de código/gestão.

Developer (Realdino): Implementação de múltiplos alunos/testemunhas nas ocorrências e vínculo de medidas no app.js via PR, além de revisão dos PRs dos colegas.

Scrum Master (Mário): Gestão da Issue #4 e Kanban, revisão e merge dos PRs, elaboração de sprints/sprint-4.md e criação da tag sprint-4.

Medidas de Fluxo (Kanban — Fecho a 09/12/2026):

WIP máximo registado: 3 itens simultâneos (dentro do limite WIP ≤ 3).

Débito (Throughput): 1 Issue principal concluída (#4).

Idade máxima dos itens em curso (Work Item Age): 4 dias (06/12 a 09/12).

Tempo de ciclo (Cycle Time): 4 dias.