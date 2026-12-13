Sprint 5 (10/12/2026 a 13/12/2026 — Semanas Simuladas 9 e 10)

1. Planeamento da Sprint (Sprint Planning — 10/12/2026)

Objectivo da Sprint (Sprint Goal): Concluir o último módulo obrigatório do Produto Mínimo Viável (Issue #5 — Histórico individual consolidado do aluno com exportação PDF), integrar a arquitectura completa cliente-servidor em Python/Flask e PostgreSQL com autenticação encriptada por perfil e finalizar toda a documentação do processo e do produto (processo.md, diagrama de casos de uso e README.md).

Issues seleccionadas:

#5 — Como coordenador de turno, quero consultar o histórico individual de cada aluno, para verificar ocorrências, medidas e contactos anteriores.

#7 — Como coordenador de turno, quero agendar reuniões de acompanhamento e visualizar indicadores por categoria e turma, para apoiar a gestão pedagógica e os relatórios trimestrais.

Divisão de Responsabilidades:

Product Owner (Délcia Nzila): Redacção e integração do acordo de processo (processo.md na raiz do repositório), actualização do Diagrama de Casos de Uso (docs/casos_uso.png) e validação dos critérios de aceitação finais.

Developer (Realdino Francisco): Implementação e integração da versão completa da aplicação (app.py, database/schema.sql, templates/, static/) com persistência em PostgreSQL, controlo de acesso RBAC e ficha individual em PDF (Closes #5).

Scrum Master (Mário João): Coordenação do quadro Kanban (WIP ≤ 3), revisão e aprovação dos Pull Requests da equipa, registo formal da Sprint 5 (sprints/sprint-5.md) e encerramento do repositório com git tag sprint-5.

2. Reuniões Diárias (Daily Scrum)

Semana Simulada 9 (10/12 e 11/12/2026)

Dia 1 — 10/12/2026

Mário João (Scrum Master): Fiz a revisão da Sprint 4 e configurei o quadro Kanban para a Sprint 5 (sprint:@current); vou acompanhar a integração do histórico individual do aluno e apoiar a consolidação documental. Sem impedimentos.

Délcia Nzila (Product Owner): Validei os critérios de aceitação da Issue #5 e o campo de iteração no GitHub Projects; vou estruturar o documento processo.md cobrindo as Actividades 1 a 8. Sem impedimentos.

Realdino Francisco (Developer): Estruturei o servidor Python/Flask (app.py) e o esquema relacional PostgreSQL (database/schema.sql); vou implementar a consulta consolidada do histórico do aluno e a exportação em PDF. Sem impedimentos.

Dia 2 — 11/12/2026

Mário João (Scrum Master): Monitorizei o fluxo da Issue #5 no quadro e validei o diagrama de casos de uso; vou testar os fluxos de autenticação e permissões por perfil. Sem impedimentos.

Délcia Nzila (Product Owner): Organizei as vistas «Lista do produto» e «Sprint actual» no Kanban e concluí o levantamento crítico da Actividade 8; vou finalizar a redacção do processo.md. Sem impedimentos.

Realdino Francisco (Developer): Concluí o painel de histórico individual do aluno, os relatórios por turma/categoria e o template de impressão PDF; vou preparar os dados fictícios de teste e a estrutura final de pastas. Sem impedimentos.

Semana Simulada 10 (12/12 e 13/12/2026)

Dia 3 — 12/12/2026

Mário João (Scrum Master): Realizei testes funcionais locais nos cinco módulos da aplicação e nos quatro perfis de acesso; vou coordenar as revisões cruzadas dos Pull Requests finais. Sem impedimentos.

Délcia Nzila (Product Owner): Finalizei o processo.md e a actualização da documentação técnica (README.md); vou submeter o Pull Request documental na main. Sem impedimentos.

Realdino Francisco (Developer): Validei o controlo de acesso RBAC, a persistência em PostgreSQL e a responsividade multiplataforma; vou submeter o Pull Request completo da aplicação fechando a Issue #5. Sem impedimentos.

Dia 4 — 13/12/2026

Mário João (Scrum Master): Revi e aprovei (juntamente com a Délcia) os Pull Requests finais do processo.md e da versão completa da Caderneta Digital, subi o registo sprints/sprint-5.md e lancei a etiqueta sprint-5. Sem impedimentos.

Délcia Nzila (Product Owner): Integrei o processo.md com aprovação dos pares, revi e aprovei a versão final da aplicação e validei o cumprimento de todos os critérios de aceitação na Revisão da Sprint. Sem impedimentos.

Realdino Francisco (Developer): Integrei a versão completa da aplicação em Flask/PostgreSQL na main (Closes #5), revi e aprovei o registo da Sprint 5 e preparei o ambiente para publicação online. Sem impedimentos.

3. Revisão da Sprint (Sprint Review — 13/12/2026)

Incremento demonstrado: Aplicação web completa Caderneta Digital do Coordenador de Turno (Python/Flask + PostgreSQL) com os cinco módulos obrigatórios e funcionalidades de evolução operacionais:

Autenticação por palavra-passe encriptada e controlo de acesso por perfil (Administrador, Coordenador, Direcção e Consulta);

Gestão de cursos, turmas, turnos e alunos com dados estritamente fictícios (Lei n.º 22/11);

Registo de ocorrências escolares com associação de múltiplos alunos e testemunhas;

Gestão e acompanhamento de medidas disciplinares vinculadas às ocorrências;

Consulta do histórico individual consolidado do aluno com exportação de ficha disciplinar em PDF, além de registo de encarregados, contactos, reuniões e relatórios estatísticos.

Demonstração e retorno: A Product Owner (Délcia Nzila) representou o coordenador de turno e validou que todos os critérios de aceitação das Issues #5 e #7 e dos três cenários do laboratório foram integralmente satisfeitos.

4. Retrospectiva e Medidas de Fluxo (Sprint Retrospective — 13/12/2026)

O que funcionou bem: A revisão cruzada rigorosa antes do merge (com aprovação de dois membros nos PRs principais da Sprint 5) garantiu a estabilidade da versão final em Flask/PostgreSQL e a coerência completa com a documentação no processo.md.

O que pode melhorar: Evitar concentrar a integração de grandes pacotes técnicos nas horas finais da última sprint, mantendo commits e PRs menores desde os primeiros dias.

Actualização do «Desafio a vigiar» (processo.md): Superaram-se os bloqueios iniciais de horário e disponibilidade de computadores através do alinhamento nocturno e da redistribuição colaborativa de testes e revisões, encerrando as 10 semanas simuladas com todos os entregáveis integrados.

Medidas de Fluxo (Kanban — Fecho a 13/12/2026):

WIP máximo registado: 2 itens simultâneos (dentro do limite acordado WIP ≤ 3 em In progress).

Débito (Throughput): 2 itens concluídos na Sprint (#5 e #7).

Idade máxima dos itens em curso (Work Item Age): 4 dias (10/12 a 13/12/2026).

Tempo de ciclo médio (Cycle Time): 4 dias por item concluído.

5. Contribuições e Revisões por Membro

Mário João (Scrum Master):

Contribuição: Registo formal da Sprint 5 (sprints/sprint-5.md), gestão do quadro Kanban, validação funcional dos módulos e criação da etiqueta final sprint-5.

Revisão feita: Revisão e aprovação (Approved) do Pull Request da aplicação completa (Realdino) e do Pull Request do processo.md (Délcia).

Délcia Nzila (Product Owner):

Contribuição: Elaboração e integração do acordo de processo (processo.md) na raiz do repositório e validação final do incremento na Revisão da Sprint.

Revisão feita: Revisão e aprovação (Approved) do Pull Request da aplicação completa (Realdino).

Realdino Francisco (Developer):

Contribuição: Implementação e integração da versão completa da Caderneta Digital em Python/Flask e PostgreSQL, incluindo histórico individual do aluno e exportação PDF (Closes #5).

Revisão feita: Revisão e aprovação (Approved) do Pull Request do registo da Sprint 5 (sprints/sprint-5.md).