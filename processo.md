# Processo de Desenvolvimento Ágil — Caderneta Digital do Coordenador de Turno

Este documento constitui o acordo de trabalho do grupo (Mário João, Délcia e Realdino) para o projecto **Caderneta Digital do Coordenador de Turno** (Engenharia de Software I — Lab #02), consolidando os resultados da Parte I conforme as fontes oficiais indicadas no guião.

---

## Valores do grupo

Com base no *Manifesto para o Desenvolvimento Ágil de Software* (Beck et al., 2001), o grupo definiu quatro decisões concretas para orientar o desenvolvimento da aplicação:

| Valor do Manifesto Ágil | Decisão concreta do grupo na Caderneta Digital | O que continua a ter valor (lado direito) |
| :--- | :--- | :--- |
| **Indivíduos e interações** mais que processos e ferramentas | Ajustar a reunião diária para o período da noite e resolver bloqueios de hardware e revisões de *Pull Requests* em comunicação directa antes de integrar alterações na `main`. | O uso disciplinado do Git, do quadro Kanban no GitHub Projects e dos registos padronizados das sprints (`sprints/sprint-N.md`). |
| **Software a funcionar** mais que documentação abrangente | Entregar incrementos testáveis dos cinco módulos obrigatórios desde as primeiras iterações, validando cada funcionalidade localmente no navegador e na base de dados. | A documentação essencial do projecto: `README.md`, `processo.md`, especificação de requisitos, diagrama de casos de uso e modelo de dados. |
| **Colaboração com o cliente** mais que negociação de contratos | Validar os cenários escolares (ocorrências colectivas, seguimento de medidas/contactos e relatórios por turma) através de demonstrações curtas ao coordenador de turno/docente no fecho de cada sprint. | A lista inicial de quinze pedidos e os critérios de aceitação registados previamente em cada *issue*. |
| **Responder a mudanças** mais que seguir um plano | Adaptar o horário dos eventos diários, redistribuir tarefas consoante a disponibilidade de computadores e evoluir a arquitectura da solução (migrando a interface inicial para Python/Flask com PostgreSQL) face aos problemas detectados. | O planeamento estruturado nas cinco sprints (24 de Novembro a 13 de Dezembro de 2026) e o foco no Objectivo do Produto. |

**Porque «mais do que» não significa «em vez de»:**
No Manifesto Ágil, a expressão «mais do que» estabelece uma prioridade relativa e não o abandono dos elementos à direita. Ao privilegiar *software a funcionar* mais que *documentação abrangente*, o grupo não deixou de elaborar o modelo de dados, o diagrama de casos de uso ou o manual de instalação e testes no `README.md`; pelo contrário, garantiu que essa documentação fosse objectiva, sincronizada com o código funcional e útil para a manutenção e defesa do projecto, evitando documentos extensos dissociados de uma aplicação real.

*Fonte consultada: Beck et al. (2001), Manifesto for Agile Software Development (`agilemanifesto.org`).*

---

## Equipa

De acordo com a secção *«Scrum Team»* do *The Scrum Guide 2020* (Schwaber & Sutherland, 2020), a equipa Scrum é pequena, coesa e organizada em torno de três responsabilidades (*accountabilities*):

| Membro | Responsabilidade (*Accountability*) | Tarefas concretas no projecto |
| :--- | :--- | :--- |
| **Délcia** | **Product Owner** | Gerir e ordenar a Lista do Produto no GitHub Projects; redigir histórias de utilizador com critérios de aceitação; representar o coordenador de turno nas revisões de sprint; elaborar o diagrama de casos de uso e documentar o modelo de dados. |
| **Mário João** | **Scrum Master** | Facilitar os eventos do Scrum; manter o ficheiro `processo.md` e os registos das sprints (`sprints/sprint-1.md` a `sprint-5.md`); zelar pelo cumprimento das regras do quadro Kanban, dos fluxos de revisão no GitHub e da Definição de Pronto; ajudar a remover impedimentos. |
| **Realdino** | **Developer** | Conceber a arquitectura da aplicação; estruturar e corrigir a base de dados relacional PostgreSQL (`database/schema.sql`) e o servidor Python/Flask (`app.py`); integrar a interface responsiva (`templates/` e `static/`); executar testes e participar nas revisões de código. |

*(Nota: Em conformidade com o guião do laboratório, todos os membros participam na análise, revisão por pares, testes e documentação, ajustando a execução prática conforme a disponibilidade operacional dos computadores da equipa.)*

**O que muda ao falar em «responsabilidades» (*accountabilities*) e não em «papéis» (*roles*):**
Na edição de 2020 do *Scrum Guide*, o termo «papéis» (*roles*) foi substituído por «responsabilidades» (*accountabilities*) para afastar a ideia de cargos isolados ou barreiras hierárquicas dentro da equipa. Cada membro responde por um resultado específico (valor do produto, eficácia do processo ou qualidade técnica do incremento), mas toda a Equipa Scrum colabora de forma flexível na execução, revisão e validação para cumprir o Objectivo da Sprint.

*Fonte consultada: Schwaber & Sutherland (2020), The Scrum Guide, secção «Scrum Team» (`scrumguides.org`).*

---

## Eventos

Dado o calendário académico de 20 dias reais (24 de Novembro a 13 de Dezembro de 2026) equivalentes a 10 semanas simuladas, cada sprint tem a duração fixa de **4 dias reais** (2 semanas simuladas). A tabela seguinte compara o *The Scrum Guide 2020* com as adaptações definidas pelo grupo:

| Evento | Propósito | Participantes | Duração máxima (Sprint de 1 mês) | Duração escolhida (Sprint de 4 dias) | Saída / Resultado do evento |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Sprint** | Contentor temporal fixo onde as ideias são transformadas em valor incremental. | Toda a Equipa Scrum | 1 mês (ou menos) | **4 dias reais** (2 semanas simuladas) | Incremento funcional integrado na `main` e marcado com a etiqueta `sprint-N`. |
| **Sprint Planning** | Definir o objectivo da sprint, seleccionar os itens da Lista do Produto e planear a entrega. | Toda a Equipa Scrum | 8 horas | **30 minutos** (1.º dia da sprint) | Objectivo da Sprint e *issues* atribuídas à iteração em `sprints/sprint-N.md` e na vista «Sprint actual». |
| **Daily Scrum** | Inspecionar o progresso rumo ao Objectivo da Sprint, identificar bloqueios e coordenar revisões. | Developers (com alinhamento de toda a equipa) | 15 minutos por dia | **10 minutos no período da noite** + registo escrito diário (3 linhas por membro) | Entrada diária registada no ficheiro `sprints/sprint-N.md` via *Pull Request* e coordenação das aprovações pendentes. |
| **Sprint Review** | Inspecionar o incremento produzido na sprint e adaptar a Lista do Produto consoante o retorno. | Equipa Scrum e Coordenador de Turno (ou PO) | 4 horas | **30 minutos** (4.º dia da sprint) | Demonstração funcional enviada/apresentada, retorno documentado e actualização do *backlog*. |
| **Sprint Retrospective** | Planear melhorias de qualidade e eficácia do processo para a sprint seguinte. | Toda a Equipa Scrum | 3 horas | **20 minutos** (logo após a Sprint Review) | Acções de melhoria registadas em `sprints/sprint-N.md` e actualização da secção «Desafio a vigiar». |

**Justificação das durações e adaptações:**
As durações máximas previstas para sprints de um mês foram reduzidas proporcionalmente para que os eventos não absorvessem o tempo curto de programação e testes de uma sprint de 4 dias. A **Daily Scrum foi ajustada para o período da noite** (combinando alinhamento síncrono breve com registo escrito em *o que fiz*, *o que vou fazer* e *impedimentos* no ficheiro da sprint) para resolver conflitos de horário durante o dia que estavam a dificultar revisões e aprovações atempadas no GitHub. A *Sprint Review* e a *Sprint Retrospective* foram realizadas na mesma sessão de encerramento, mantendo propósitos e registos separados.

*Fonte consultada: Schwaber & Sutherland (2020), The Scrum Guide, secção «Scrum Events» (`scrumguides.org`).*

---

## Objectivo do Produto e Definição de Pronto

De acordo com a secção *«Scrum Artifacts»* do *The Scrum Guide 2020*, cada artefacto possui um compromisso que assegura transparência e foco:

* **Objectivo do Produto (*Product Goal*):**
  Conceber, desenvolver e entregar uma aplicação web multiplataforma e segura — a **Caderneta Digital do Coordenador de Turno** — capaz de centralizar a gestão de turmas, alunos, encarregados de educação, ocorrências escolares com múltiplos intervenientes, medidas disciplinares, contactos, reuniões e históricos individuais, substituindo registos dispersos por uma ferramenta fiável, acessível e auditável.

* **Objectivo da Sprint 1 (*Sprint Goal*):**
  Configurar o ambiente colaborativo do projecto (repositório, quadro Kanban, requisitos e modelo de dados) e entregar a estrutura base da aplicação com autenticação por perfil e gestão inicial de turmas e alunos fictícios.

* **Definição de Pronto (*Definition of Done*):**
  Um item da Lista do Produto só é considerado **Pronto (*Done*)** quando satisfaz todos os critérios seguintes:
  1. Todos os critérios de aceitação definidos na *issue* estão implementados e validados;
  2. O trabalho foi desenvolvido num ramo dedicado, submetido por *Pull Request* com referência `Closes #n` e revisto/aprovado por outro membro da equipa;
  3. A funcionalidade executa localmente sem erros, respeita o controlo de acesso por perfil e persiste os dados correctamente na base de dados;
  4. A interface funciona em computador e telemóvel (responsiva) e respeita os requisitos mínimos de usabilidade e acessibilidade (contraste, etiquetas `<label>`, navegação por teclado e mensagens de erro claras);
  5. Todos os dados pessoais utilizados são estritamente fictícios (Lei n.º 22/11, de 17 de Junho) e a documentação correspondente está actualizada.

**Por que cada artefacto tem um compromisso associado e o que acontece a itens não concluídos:**
Cada artefacto possui um compromisso para tornar o progresso mensurável e criar alinhamento: o *Product Goal* orienta a evolução da Lista do Produto, o *Sprint Goal* dá unidade e foco à Lista da Sprint, e a *Definition of Done* garante a qualidade técnica do Incremento. Se um item não cumprir integralmente a **Definição de Pronto** no fim da sprint, ele **não é incluído no Incremento nem apresentado como concluído**; permanece visível como incompleto, regressa à Lista do Produto para reavaliação pelo *Product Owner* e é re-planeado numa sprint posterior.

*Fonte consultada: Schwaber & Sutherland (2020), The Scrum Guide, secção «Scrum Artifacts» (`scrumguides.org`).*

---

## Regras do quadro

Com base no *The Kanban Guide* (Vacanti & Coleman, 2020) e no *GitHub Docs*, o grupo aplica as **três práticas do Kanban** no quadro público **«Caderneta Digital - Kanban»** (`https://github.com/users/Delcia-isptec/projects/1`):

1. **Definir e visualizar o fluxo de trabalho:** Todas as histórias de utilizador são representadas visualmente no quadro desde o planeamento até à conclusão, exibindo a iteração (`Sprint 1` a `Sprint 5`), a prioridade, o responsável e o estado actual.
2. **Gerir ativamente os itens no fluxo:** A equipa limita o trabalho em curso (WIP), monitoriza diariamente os cartões activos nas reuniões nocturnas e dá prioridade à revisão e fecho dos itens em curso antes de iniciar novas tarefas.
3. **Melhorar continuamente o fluxo:** No fecho de cada sprint, o grupo calcula as medidas de fluxo (WIP máximo, débito, idade do item mais antigo e tempo de ciclo) e ajusta as regras de coordenação durante a retrospectiva.

**Descrição das colunas do fluxo:**
* **`Backlog`:** Histórias de utilizador identificadas para o produto que aguardam refinamento ou selecção para uma sprint futura.
* **`Ready`:** *Issues* seleccionadas no *Sprint Planning* da sprint em curso, com critérios de aceitação definidos e prontas a iniciar.
* **`In progress`:** Itens em desenvolvimento activo ou documentação num ramo dedicado por um membro da equipa.
* **`In review`:** Itens com *Pull Request* aberto no GitHub a aguardar revisão, testes locais e aprovação por um colega antes do *merge* na `main`.
* **`Done`:** Itens cujo *Pull Request* foi aprovado e integrado na `main`, cumprindo na íntegra a Definição de Pronto.

**Justificação do limite de trabalho em curso (WIP):**
Estabeleceu-se o limite máximo de **3 itens na coluna `In progress`** (equivalente a 1 item activo por integrante da equipa de 3 membros) e **5 itens na coluna `In review`**. Este limite evita o excesso de trabalho paralelo, reduz o risco de alterações ficarem bloqueadas sem revisão — agravado pela dependência de computadores entre membros — e incentiva a conclusão colaborativa dos itens em andamento antes de puxar novas tarefas de `Ready`.

*Fontes consultadas: Vacanti & Coleman (2020), The Kanban Guide (`kanbanguides.org`); GitHub Docs: Customizing the board layout (`docs.github.com`).*

---

## Desafio a vigiar

Na revisão sistemática da literatura *«Kanban in software development: A systematic literature review»*, Ahmad, Markkula e Oivo (2013) identificaram os seguintes benefícios e desafios na adopção do Kanban em engenharia de software:

* **Dois benefícios relatados:**
  1. **Aumento da visibilidade e transparência do fluxo de trabalho**, permitindo detectar rapidamente bloqueios e alinhar o estado das tarefas entre toda a equipa;
  2. **Redução do tempo de entrega (*lead time*) e maior consistência nas entregas**, obtidos através da limitação do trabalho em curso (WIP) e do foco na conclusão sequencial dos itens.

* **Dois desafios relatados:**
  1. **Dificuldade em manter a disciplina nos limites de WIP e nas políticas explícitas de fluxo**, especialmente quando surgem pressões de prazo ou falhas de coordenação na revisão de trabalho;
  2. **Ausência de práticas prescritas de planeamento, engenharia e gestão de recursos**, exigindo que a equipa estabeleça cadências e mecanismos próprios para lidar com restrições técnicas.

**Desafios reais monitorizados pelo grupo (revistos nas retrospectivas):**
1. **Conflitos de horário e integrações sem aprovação prévia no GitHub:** Desencontros de horário dificultaram inicialmente a revisão de código entre pares, levando a algumas alterações integradas sem aprovação formal prévia. **Acção tomada:** Ajuste da *Daily Scrum* para o **período da noite**, garantindo disponibilidade conjunta para alinhar pendências e aprovar *Pull Requests*.
2. **Falta, dependência e problemas técnicos nos computadores dos membros:** A escassez de máquinas próprias para todos em simultâneo, a dependência de equipamentos partilhados e avarias técnicas dificultaram o cumprimento regular de pelo menos uma contribuição e uma revisão por integrante em cada sprint. **Acção tomada:** Redistribuição flexível das tarefas conforme a operacionalidade dos equipamentos e uso das sessões nocturnas para validação conjunta.
3. **Evolução não estritamente sequencial nas 10 semanas simuladas:** Em consequência das limitações de hardware e dos conflitos de coordenação referidos, o grupo não conseguiu manter uma evolução totalmente linear e contínua no GitHub ao longo de todas as 10 semanas simuladas, concentrando entregas nos períodos em que as máquinas estavam operacionais e a equipa sincronizada. **Acção tomada:** Registo transparente nos ficheiros das sprints (`sprints/sprint-N.md`) e priorização rigorosa dos cinco módulos obrigatórios do produto mínimo.

*Fonte consultada: Ahmad, M. O., Markkula, J., & Oivo, M. (2013). Kanban in software development: A systematic literature review. 39th Euromicro Conference on Software Engineering and Advanced Applications (SEAA), IEEE.*

---

## Como combinamos o Scrum e o Kanban

### Comparação entre Scrum e Kanban

| Dimensão | Scrum (*The Scrum Guide 2020*) | Kanban (*The Kanban Guide*) |
| :--- | :--- | :--- |
| **Ritmo das entregas** | Iterativo e incremental em ciclos de duração fixa (*Sprints*), entregando um incremento pronto no fim de cada ciclo. | Fluxo contínuo baseado num sistema *pull*, sem iterações obrigatórias de duração fixa. |
| **Responsabilidades** | Define três responsabilidades obrigatórias (*Product Owner*, *Scrum Master* e *Developers*). | Não prescreve papéis ou responsabilidades específicas; adapta-se à organização existente da equipa. |
| **Mudanças a meio do ciclo** | Evita alterações que comprometam o Objectivo da Sprint; novos pedidos aguardam, em regra, a sprint seguinte. | Permite adicionar ou repriorizar itens continuamente desde que exista capacidade dentro dos limites de WIP. |
| **Medidas usadas** | Avalia o progresso face ao Objectivo da Sprint e inspecciona empiricamente o Incremento. | Utiliza quatro medidas quantitativas de fluxo: WIP, débito (*throughput*), idade do item em curso e tempo de ciclo. |

### Combinação adoptada pelo grupo
Com base no *The Kanban Guide for Scrum Teams* (Scrum.org, 2021), o grupo combina a cadência estruturada do Scrum com a gestão visual e analítica do Kanban:
* **Do Scrum:** Adoptam-se as 5 sprints de 4 dias reais (10 semanas simuladas), as responsabilidades da equipa (Délcia como PO, Mário como Scrum Master e Realdino como Developer), os cinco eventos adaptados (com *Daily Scrum* nocturna) e os artefactos com os seus compromissos.
* **Do Kanban:** Adoptam-se o quadro visual no GitHub Projects (`Backlog`, `Ready`, `In progress`, `In review`, `Done`), os limites de WIP nas colunas activas e o cálculo das quatro medidas de fluxo no fecho de cada sprint.
* **Como as medidas de fluxo apoiam os eventos do Scrum:** Na *Daily Scrum* nocturna, a **idade dos itens em curso** e o **WIP** ajudam a identificar cartões parados por falta de computador ou revisão pendente; na *Sprint Review*, o **débito** mostra o volume real concluído; e na *Sprint Retrospective*, o **tempo de ciclo** ajuda a diagnosticar bloqueios e reorganizar a distribuição de trabalho para a sprint seguinte.

*Fontes consultadas: Scrum.org (2021), The Kanban Guide for Scrum Teams (`scrum.org`); Schwaber & Sutherland (2020), The Scrum Guide; Vacanti & Coleman (2020), The Kanban Guide.*

---

## Ferramentas

Além das ferramentas obrigatórias do laboratório (Git, GitHub, GitHub Projects, Scrum e inteligência artificial), o grupo utilizou as seguintes ferramentas adicionais funcionais e usadas pela equipa:

| Ferramenta | Finalidade no projecto | Evidência e uso pela equipa |
| :--- | :--- | :--- |
| **Python / Flask & PostgreSQL** | Implementação do servidor web, autenticação com palavra-passe encriptada, controlo de acesso por perfil e persistência relacional dos dados escolares. | Executado localmente pelos membros para testes funcionais, correcção de esquema SQL e demonstração do produto. |
| **Mermaid Live Editor** | Modelação declarativa e exportação do diagrama de casos de uso (`docs/casos_uso.png`). | Utilizado na documentação de requisitos e integrado no repositório e no relatório final. |
| **WhatsApp** | Comunicação síncrona rápida entre os membros para alinhar as reuniões nocturnas, partilhar equipamentos, coordenar revisões de PR e enviar demonstrações ao coordenador de turno/docente. | Utilizado continuamente ao longo das 5 sprints como canal complementar de coordenação. |

---

## Regras de uso da IA

### Verificação crítica frente ao *The Scrum Guide 2020* (Actividade 8)
* **Ferramenta utilizada:** ChatGPT (OpenAI)
* **Data da consulta:** 24 de Novembro de 2026
* **Pergunta feita:** *«Quais são os papéis do Scrum e os seus eventos?»*
* **Resposta obtida (resumo):** A ferramenta indicou que o Scrum possui **três papéis** (*Product Owner*, *Scrum Master* e *Development Team*) e **cinco eventos** (*Sprint Planning*, *Daily Scrum*, *Sprint Review*, *Sprint Retrospective* e *Backlog Refinement*).
* **Análise e comparação com o *The Scrum Guide 2020*:**
  O confronto com o guia oficial identificou **três divergências/termos desactualizados**:
  1. **Uso de «papéis» (*roles*) e «Development Team»:** Na secção *«Scrum Team»*, o *Scrum Guide 2020* substituiu *roles* por *accountabilities* (responsabilidades) e eliminou o subgrupo *Development Team*, passando a referir apenas **Developers** dentro de uma única Equipa Scrum;
  2. **Classificação indevida do *Backlog Refinement* como evento:** Na secção *«Scrum Events»*, o refinamento do *Product Backlog* é definido como uma actividade contínua e **não** como um evento formal do Scrum;
  3. **Omissão da *Sprint* como evento:** Segundo a secção *«Scrum Events»*, os cinco eventos formais são a própria **Sprint** (que contém os restantes eventos), o *Sprint Planning*, a *Daily Scrum*, a *Sprint Review* e a *Sprint Retrospective*.

### Como o grupo utiliza e verifica o código e o texto produzidos pela IA
No desenvolvimento da **Caderneta Digital do Coordenador de Turno**, a inteligência artificial foi empregue de forma dirigida em duas frentes principais:
* **ChatGPT:** Utilizado para gerar a estrutura inicial do *frontend* do sistema (HTML, CSS e JavaScript), tomando como modelo um *template* de Sistema de Gestão Escolar.
* **Gemini:** Utilizado para melhorar a estrutura da base de dados relacional, gerar o ficheiro Python (`app.py`) da aplicação, implementar funcionalidades adicionais (como a exportação/descarga do histórico estudantil) e apoiar na identificação e correcção da maioria dos *bugs* encontrados durante os testes.

Para garantir rigor técnico e conformidade com as regras do laboratório, o grupo aplica quatro regras obrigatórias de verificação:
1. **Confronto com fontes oficiais:** Toda a terminologia teórica e estrutura de processo são verificadas directamente nos guias oficiais (*Scrum Guide 2020*, *Kanban Guide*, *GitHub Docs*, *Pro Git*, *WCAG 2.2* e *Nielsen*).
2. **Testes locais e revisão por pares:** Todo o código HTML, CSS, JavaScript, Python e SQL gerado com apoio de IA é testado localmente e revisto pelos membros antes da integração na `main`, permitindo detectar e corrigir falhas reais (como incompatibilidades entre o esquema SQL e as consultas da aplicação).
3. **Domínio individual:** Cada integrante analisa e testa as funcionalidades e secções produzidas, garantindo capacidade de explicar sozinho qualquer parte do código e do relatório na defesa individual.
4. **Conformidade legal e transparência:** Todos os dados utilizados nos testes e demonstrações são estritamente fictícios (Lei n.º 22/11, de 17 de Junho) e o uso das ferramentas de IA é integralmente declarado no relatório final.

*Fonte consultada: Schwaber & Sutherland (2020), The Scrum Guide, secções «Scrum Team» e «Scrum Events» (`scrumguides.org`).*