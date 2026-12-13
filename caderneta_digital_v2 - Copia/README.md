# Caderneta Digital do Coordenador de Turno

Aplicação web responsiva desenvolvida em **Python (Flask)** com base de dados **PostgreSQL** para apoiar a gestão de alunos, turmas, ocorrências disciplinares (com múltiplos alunos e testemunhas), medidas aplicadas e consulta de histórico individual.

## 1. Documentação Técnica (Instalação e Execução Local)

### Pré-requisitos
- Python 3.10 ou superior
- PostgreSQL 14 ou superior

### Passo 1: Criar a Base de Dados PostgreSQL
Crie uma base de dados chamada `caderneta_digital` e execute o ficheiro `database/schema.sql`:
```bash
psql -U postgres -c "CREATE DATABASE caderneta_digital;"
psql -U postgres -d caderneta_digital -f database/schema.sql
```

### Passo 2: Configurar Variáveis de Ambiente
Copie o ficheiro `.env.example` para `.env` e ajuste a palavra-passe do PostgreSQL na variável `DATABASE_URL`:
```bash
cp .env.example .env
```

### Passo 3: Instalar Dependências e Executar
```bash
python -m venv venv
# Windows:
venv\Scripts\activate
# Linux / macOS:
source venv/bin/activate

pip install -r requirements.txt
python app.py
```
Aceda no navegador a: `http://localhost:5000` (será redirecionado automaticamente para `/login`).

## 2. Manual do Utilizador

### Contas de Demonstração (Dados Fictícios)
Na primeira execução, o sistema cria automaticamente 4 utilizadores com palavras-passe encriptadas:
- **Administrador:** `admin@escola.ao` | Palavra-passe: `Admin@2026` (Acesso total, incluindo gestão de utilizadores e perfis)
- **Coordenador:** `coordenador@escola.ao` | Palavra-passe: `Coord@2026` (Gestão de alunos, turmas, ocorrências, medidas, contactos e reuniões)
- **Direcção:** `direccao@escola.ao` | Palavra-passe: `Dir@2026` (Consulta de indicadores, histórico de alunos e relatórios)
- **Consulta:** `consulta@escola.ao` | Palavra-passe: `Cons@2026` (Apenas leitura)

### Estrutura do Projecto
- `app.py`: Backend Flask com rotas de páginas (`/login`, `/logout`, `/`), autenticação e API REST protegida por perfis.
- `database/schema.sql`: Script SQL para criação das tabelas PostgreSQL e inserção de dados iniciais fictícios.
- `templates/login.html`: Página dedicada de autenticação por email e palavra-passe.
- `templates/index.html`: Interface principal da aplicação após autenticação.
- `static/style.css`: Folha de estilos completa e responsiva.
- `static/app.js`: Lógica de interface, modais, seleção múltipla de alunos e histórico individual.

## 3. Relatório de Testes
- **Teste de Autenticação:** Aceder a `/` sem sessão activa redireciona para `/login`. Pedidos à API sem sessão devolvem HTTP 401.
- **Teste de Permissões (RBAC):** Perfis `Direcção` e `Consulta` não visualizam botões de criação/edição e recebem HTTP 403 se tentarem escrever via API.
- **Teste de Ocorrência Múltipla:** Associação de 3 alunos na mesma ocorrência persistida em `ocorrencia_alunos` e visível no histórico individual de cada aluno.
