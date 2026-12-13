# Caderneta Digital do Coordenador de Turno

**Disciplina:** Engenharia de Software I (2026/2027) — ISPTEC  
**Turma:** M3  
**Grupo:** 7

## Membros do Grupo
* Mário da Silva João (Scrum Master)
* Délcia Nsimba Dombele Nzila (Product Owner)
* Realdino Vasco Francisco (Developer)
* Ricardo Pembele (Developer)

## Links do Projecto
* **Repositório:** https://github.com/Mario-Joao/ENG-SO_Project
* **Quadro Kanban (GitHub Projects):** https://github.com/users/Delcia-isptec/projects/1

## Documentação Técnica
Aplicação web responsiva com *frontend* em HTML, CSS e JavaScript, *backend* em Python (**Flask**) e base de dados **PostgreSQL** (`psycopg`). *(Nota: o phpMyAdmin destina-se a MySQL/MariaDB; use o **pgAdmin 4**, incluído no instalador do PostgreSQL.)*

1. Extraia o `.zip` para uma pasta sem duplicação (ex.: `C:\PROJECTOS\caderneta_digital`), com `app.py`, `templates` e `static` na raiz.
2. Instale o **Python 3** (`python.org/downloads`) marcando **Add python.exe to PATH** e confirme no CMD com `py --version`.
3. Instale o **PostgreSQL** (15, 16 ou 17 em `postgresql.org/download/windows`) com *PostgreSQL Server*, *pgAdmin 4* e *Command Line Tools*, palavra-passe `postgres`, porta `5432` e sem *Stack Builder*.
4. No **pgAdmin 4**, ligue ao servidor (`postgres`), crie a base `caderneta_digital` e execute o script SQL das 9 tabelas na **Query Tool** (`F5`).
5. Confirme em `app.py` (ou `.env`) a linha `DATABASE_URL = "postgresql://postgres:SUA_SENHA@localhost:5432/caderneta_digital"` e, no CMD, execute:
   ```cmd
   cd C:\PROJECTOS\caderneta_digital
   py -m pip install flask psycopg[binary] werkzeug python-dotenv
   py app.py

## Manual do Utilizador
Contas iniciais criadas automaticamente (dados fictícios):
- **Administrador:** `admin@escola.ao` / `Admin@2026` — gestão de utilizadores, perfis, estrutura e todos os registos.
- **Coordenador:** `coordenador@escola.ao` / `Coord@2026` — gerir alunos, ocorrências, medidas, contactos e reuniões.
- **Direcção:** `direccao@escola.ao` / `Dir@2026` — consulta integral, relatórios, histórico individual e exportação PDF.
- **Consulta:** `consulta@escola.ao` / `Cons@2026` — apenas visualização de listagens, ocorrências e fichas.

**Ordem de utilização diária:**
1. **Gestão > Turmas e cursos:** cadastre cursos e turmas com o respetivo turno (*Manhã*, *Tarde* ou *Noite*).
2. **Alunos e Encarregados:** registe o aluno com número de processo único e associe o encarregado e contacto telefónico.
3. **Ocorrências Escolares:** selecione um ou vários alunos na lista múltipla, preencha data, tipo (*Atraso*, *Falta*, *Comportamento*, *Conflito*, *Outro*), testemunhas e descrição.
4. **Medidas, Contactos e Reuniões:** associe medidas ao aluno/ocorrência, registe contactos com encarregados e agende reuniões.
5. **Histórico e PDF:** em *Alunos*, clique no ícone de folha de documento (*Ver histórico do aluno*) e depois em **Baixar PDF** (canto superior direito) para gerar a ficha em A4[span_0](start_span)[span_0](end_span)[span_1](start_span)[span_1](end_span).

## Relatório de Testes
- **Base de dados e arranque:** criação da base `caderneta_digital` no *pgAdmin 4*, execução do script SQL e arranque local com `py app.py` em `http://127.0.0.1:5000` — **OK**.
- **Autenticação e perfis:** acesso e restrições testados nas quatro contas iniciais (*Administrador*, *Coordenador*, *Direcção* e *Consulta*) — **OK**.
- **Fluxos e exportação:** registo de cursos/turmas, alunos/encarregados, ocorrências com múltiplos alunos, medidas, contactos, reuniões e exportação do histórico em PDF (A4) — **OK**.
- **Interface, acessibilidade e dados fictícios:** validação em computador e vista móvel/responsiva, navegação por teclado, contraste/etiquetas e uso exclusivo de dados fictícios (Lei n.º 22/11) — **OK**.
