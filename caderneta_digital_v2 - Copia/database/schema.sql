-- =====================================================================
-- CADERNETA DIGITAL DO COORDENADOR DE TURNO — ESQUEMA POSTGRESQL
-- =====================================================================

DROP TABLE IF EXISTS reunioes CASCADE;
DROP TABLE IF EXISTS contactos CASCADE;
DROP TABLE IF EXISTS medidas CASCADE;
DROP TABLE IF EXISTS ocorrencia_alunos CASCADE;
DROP TABLE IF EXISTS ocorrencias CASCADE;
DROP TABLE IF EXISTS encarregados CASCADE;
DROP TABLE IF EXISTS alunos CASCADE;
DROP TABLE IF EXISTS estrutura CASCADE;
DROP TABLE IF EXISTS utilizadores CASCADE;

-- 1. Utilizadores e Perfis de Acesso
CREATE TABLE utilizadores (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    senha_hash TEXT NOT NULL,
    perfil VARCHAR(30) NOT NULL CHECK (perfil IN ('Administrador', 'Coordenador', 'Direcao', 'Consulta')),
    ativo BOOLEAN DEFAULT TRUE,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Estrutura Escolar (Cursos e Turmas)
CREATE TABLE estrutura (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('Curso', 'Turma')),
    detalhe VARCHAR(150)
);

-- 3. Alunos
CREATE TABLE alunos (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    numero VARCHAR(40) UNIQUE NOT NULL,
    turma VARCHAR(60) NOT NULL,
    curso VARCHAR(100),
    estado VARCHAR(30) DEFAULT 'Activo' CHECK (estado IN ('Activo', 'Inactivo'))
);

-- 4. Encarregados de Educação
CREATE TABLE encarregados (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(120) NOT NULL,
    telefone VARCHAR(40) NOT NULL,
    aluno_id INTEGER REFERENCES alunos(id) ON DELETE CASCADE,
    parentesco VARCHAR(50)
);

-- 5. Ocorrências Escolares
CREATE TABLE ocorrencias (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(150) NOT NULL,
    turma VARCHAR(60),
    data DATE NOT NULL,
    tipo VARCHAR(40) NOT NULL,
    estado VARCHAR(40) NOT NULL DEFAULT 'Em análise',
    testemunhas TEXT,
    descricao TEXT NOT NULL,
    criado_por INTEGER REFERENCES utilizadores(id) ON DELETE SET NULL,
    criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Associação N:N entre Ocorrências e Vários Alunos
CREATE TABLE ocorrencia_alunos (
    ocorrencia_id INTEGER REFERENCES ocorrencias(id) ON DELETE CASCADE,
    aluno_id INTEGER REFERENCES alunos(id) ON DELETE CASCADE,
    PRIMARY KEY (ocorrencia_id, aluno_id)
);

-- 7. Medidas Disciplinares Aplicadas
CREATE TABLE medidas (
    id SERIAL PRIMARY KEY,
    medida VARCHAR(150) NOT NULL,
    aluno_id INTEGER REFERENCES alunos(id) ON DELETE CASCADE,
    ocorrencia_id INTEGER REFERENCES ocorrencias(id) ON DELETE SET NULL,
    data DATE NOT NULL,
    prazo DATE,
    estado VARCHAR(40) NOT NULL DEFAULT 'Pendente'
);

-- 8. Contactos com Encarregados
CREATE TABLE contactos (
    id SERIAL PRIMARY KEY,
    encarregado_id INTEGER REFERENCES encarregados(id) ON DELETE CASCADE,
    aluno_id INTEGER REFERENCES alunos(id) ON DELETE CASCADE,
    data DATE NOT NULL,
    canal VARCHAR(40) NOT NULL,
    resultado TEXT NOT NULL
);

-- 9. Reuniões de Acompanhamento
CREATE TABLE reunioes (
    id SERIAL PRIMARY KEY,
    assunto VARCHAR(150) NOT NULL,
    participantes TEXT NOT NULL,
    data DATE NOT NULL,
    hora VARCHAR(10) NOT NULL,
    local VARCHAR(100),
    estado VARCHAR(30) NOT NULL DEFAULT 'Agendada'
);

-- =====================================================================
-- DADOS INICIAIS FICTÍCIOS (Lei n.º 22/11 - Protecção de Dados)
-- =====================================================================
INSERT INTO estrutura (nome, tipo, detalhe) VALUES
('Informática', 'Curso', 'Área de formação técnico-profissional'),
('Electrónica', 'Curso', 'Área de formação técnico-profissional'),
('10.ª A', 'Turma', 'Informática'),
('11.ª B', 'Turma', 'Electrónica');

INSERT INTO alunos (nome, numero, turma, curso, estado) VALUES
('Ana Manuel', '2026-001', '10.ª A', 'Informática', 'Activo'),
('Paulo António', '2026-002', '10.ª A', 'Informática', 'Activo'),
('Marta José', '2026-003', '11.ª B', 'Electrónica', 'Activo');

INSERT INTO encarregados (nome, telefone, aluno_id, parentesco) VALUES
('Maria Manuel', '923 000 001', 1, 'Mãe'),
('José António', '923 000 002', 2, 'Pai');

INSERT INTO ocorrencias (titulo, turma, data, tipo, estado, testemunhas, descricao) VALUES
('Atraso recorrente', '10.ª A', '2026-12-01', 'Atraso', 'Em análise', 'Prof. Carlos Silva', 'Registo de atraso à primeira aula.'),
('Discussão no intervalo', '10.ª A / 11.ª B', '2026-12-02', 'Conflito', 'Resolvida', 'Prof.ª Helena Dias, Func. Pedro Neto', 'Desentendimento entre alunos no pátio durante o intervalo.');

INSERT INTO ocorrencia_alunos (ocorrencia_id, aluno_id) VALUES
(1, 1),
(2, 1),
(2, 2),
(2, 3);

INSERT INTO medidas (medida, aluno_id, ocorrencia_id, data, prazo, estado) VALUES
('Advertência verbal', 1, 1, '2026-12-02', '2026-12-09', 'Pendente'),
('Mediação e termo de compromisso', 2, 2, '2026-12-03', '2026-12-10', 'Concluída');
