# Modelo e Estrutura de Dados — Caderneta Digital

## 1. Visão Geral do Armazenamento
A aplicação **Caderneta Digital** utiliza armazenamento local no navegador (`localStorage`) através da chave `cadernetaDigital_v1`, definida no ficheiro `app.js`. Os dados são organizados em formato JSON numa estrutura central (`db`) dividida em 8 colecções independentes que correspondem às entidades do Modelo Conceptual do sistema.

## 2. Descrição das Entidades e Campos

### 2.1. Alunos (`alunos`)
Armazena o registo académico e estado de cada estudante acompanhado pela coordenação.
* `id` (Número): Identificador único do registo.
* `nome` (Texto): Nome completo do aluno.
* `numero` (Texto): Número de processo escolar (ex.: `2026-001`).
* `turma` (Texto): Designação da turma associada (ex.: `10.ª A`).
* `curso` (Texto): Área de formação/curso do aluno.
* `estado` (Texto): Situação actual (`Activo` ou `Inactivo`).

### 2.2. Encarregados de Educação (`encarregados`)
Guarda os contactos familiares associados aos alunos.
* `id` (Número): Identificador único do registo.
* `nome` (Texto): Nome do encarregado de educação.
* `telefone` (Texto): Número de contacto telefónico.
* `aluno` (Texto): Nome do aluno associado.
* `parentesco` (Texto): Grau de parentesco (ex.: `Mãe`, `Pai`, `Tutor`).

### 2.3. Ocorrências Escolares (`ocorrencias`)
Regista os acontecimentos disciplinares ou pedagógicos ocorridos no turno.
* `id` (Número): Identificador único da ocorrência.
* `titulo` (Texto): Resumo curto do acontecimento.
* `aluno` / `alunos` (Texto/Lista): Aluno(s) envolvido(s) na ocorrência.
* `testemunhas` (Texto): Testemunhas ou intervenientes presentes no acontecimento.
* `turma` (Texto): Turma relacionada com a ocorrência.
* `data` (Data ISO): Data do registo (`AAAA-MM-DD`).
* `tipo` (Texto): Categoria (`Atraso`, `Falta`, `Comportamento`, `Conflito` ou `Outro`).
* `estado` (Texto): Situação do acompanhamento (`Em análise`, `Resolvida` ou `Encaminhada`).
* `descricao` (Texto): Relato detalhado dos factos.

### 2.4. Medidas Disciplinares (`medidas`)
Regista as decisões aplicadas na sequência das ocorrências e o respectivo cumprimento.
* `id` (Número): Identificador único da medida.
* `medida` (Texto): Descrição da medida aplicada (ex.: `Advertência verbal`).
* `aluno` (Texto): Aluno alvo da medida.
* `ocorrencia` (Texto): Ocorrência associada à decisão.
* `data` (Data ISO): Data de aplicação da medida.
* `prazo` (Data ISO): Data limite prevista para cumprimento.
* `estado` (Texto): Estado de execução (`Pendente`, `Em acompanhamento` ou `Concluída`).

### 2.5. Contactos com Encarregados (`contactos`)
Mantém o histórico de comunicações efectuadas com os encarregados de educação.
* `id` (Número): Identificador único do contacto.
* `encarregado` (Texto): Encarregado contactado.
* `aluno` (Texto): Aluno motivo do contacto.
* `data` (Data ISO): Data da comunicação.
* `canal` (Texto): Meio utilizado (`Telefone`, `Presencial`, `Mensagem` ou `Email`).
* `resultado` (Texto): Resumo e conclusões do contacto.

### 2.6. Reuniões de Acompanhamento (`reunioes`)
Regista o agendamento e estado das reuniões presenciais ou formais.
* `id` (Número): Identificador único da reunião.
* `assunto` (Texto): Tema principal da reunião.
* `participantes` (Texto): Intervenientes convocados (encarregado, aluno, professor, coordenador).
* `data` (Data ISO): Data agendada.
* `hora` (Hora): Horário da reunião (`HH:MM`).
* `local` (Texto): Sala ou local de realização.
* `estado` (Texto): Estado actual (`Agendada`, `Realizada` ou `Cancelada`).

### 2.7. Estrutura Escolar (`estrutura`)
Organiza os cursos e as turmas disponíveis na instituição.
* `id` (Número): Identificador único do item.
* `nome` (Texto): Designação do curso ou da turma.
* `tipo` (Texto): Classificação (`Curso` ou `Turma`).
* `detalhe` (Texto): Informação complementar ou curso associado à turma.

### 2.8. Utilizadores e Perfis (`utilizadores`)
Define os utilizadores registados na plataforma e os respectivos níveis de acesso.
* `id` (Número): Identificador único do utilizador.
* `nome` (Texto): Nome completo do utilizador.
* `email` (Texto): Endereço de correio electrónico institucional.
* `perfil` (Texto): Nível de permissão (`Administrador`, `Coordenador`, `Direcção` ou `Consulta`).
