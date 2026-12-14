import os
from functools import wraps
from flask import Flask, render_template, request, jsonify, session, redirect, url_for
import psycopg
from psycopg.rows import dict_row
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("FLASK_SECRET_KEY", "caderneta-digital-dev-secret-2026")
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/caderneta_digital")


def get_db():
    return psycopg.connect(DATABASE_URL, row_factory=dict_row)


def init_default_users():
    """Garante que existem contas de teste encriptadas ao arrancar a aplicação."""
    try:
        conn = get_db()
        cur = conn.cursor()
        cur.execute("SELECT COUNT(*) AS total FROM utilizadores;")
        if cur.fetchone()["total"] == 0:
            default_users = [
                ("Administrador Geral", "admin@escola.ao", generate_password_hash("Admin@2026"), "Administrador"),
                ("Coordenador de Turno", "coordenador@escola.ao", generate_password_hash("Coord@2026"), "Coordenador"),
                ("Director Pedagógico", "direccao@escola.ao", generate_password_hash("Dir@2026"), "Direcção"),
                ("Professor Consulta", "consulta@escola.ao", generate_password_hash("Cons@2026"), "Consulta"),
            ]
            cur.executemany(
                "INSERT INTO utilizadores (nome, email, senha_hash, perfil) VALUES (%s, %s, %s, %s);",
                default_users
            )
            conn.commit()
        cur.close()
        conn.close()
    except Exception as e:
        print(f"[AVISO] Não foi possível inicializar utilizadores padrão: {e}")
    init_default_users()


# =====================================================================
# DECORADORES DE SEGURANÇA (AUTENTICAÇÃO E PERFIL)
# =====================================================================
def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if "user" not in session:
            return jsonify({"erro": "Autenticação obrigatória."}), 401
        return f(*args, **kwargs)
    return decorated


def roles_required(*allowed_roles):
    def decorator(f):
        @wraps(f)
        def decorated(*args, **kwargs):
            user = session.get("user")
            if not user:
                return jsonify({"erro": "Autenticação obrigatória."}), 401
            if user["perfil"] not in allowed_roles:
                return jsonify({"erro": f"Acesso negado para o perfil '{user['perfil']}'."}), 403
            return f(*args, **kwargs)
        return decorated
    return decorator


# =====================================================================
# ROTAS DE PÁGINAS HTML (LOGIN E DASHBOARD PRINCIPAL)
# =====================================================================
@app.route("/login", methods=["GET", "POST"])
def login_page():
    if "user" in session:
        return redirect(url_for("index"))

    erro = None
    if request.method == "POST":
        email = (request.form.get("email") or "").strip().lower()
        senha = request.form.get("senha") or ""

        if not email or not senha:
            erro = "Preencha o email e a palavra-passe."
        else:
            conn = get_db()
            cur = conn.cursor()
            cur.execute(
                "SELECT id, nome, email, senha_hash, perfil, ativo FROM utilizadores WHERE LOWER(email) = %s;",
                (email,)
            )
            user = cur.fetchone()
            cur.close()
            conn.close()

            if not user or not user["ativo"] or not check_password_hash(user["senha_hash"], senha):
                erro = "Credenciais inválidas ou conta inactiva."
            else:
                session["user"] = {
                    "id": user["id"],
                    "nome": user["nome"],
                    "email": user["email"],
                    "perfil": user["perfil"]
                }
                return redirect(url_for("index"))

    return render_template("login.html", erro=erro)


@app.route("/")
def index():
    if "user" not in session:
        return redirect(url_for("login_page"))
    return render_template("index.html", user=session["user"])


@app.route("/logout", methods=["GET", "POST"])
def logout():
    session.pop("user", None)
    if request.is_json:
        return jsonify({"mensagem": "Sessão terminada."})
    return redirect(url_for("login_page"))


# =====================================================================
# API DE SESSÃO E CARREGAMENTO GLOBAL DE DADOS
# =====================================================================
@app.route("/api/me", methods=["GET"])
def me():
    if "user" not in session:
        return jsonify({"autenticado": False}), 401
    return jsonify({"autenticado": True, "utilizador": session["user"]})


@app.route("/api/dados", methods=["GET"])
@login_required
def get_all_data():
    conn = get_db()
    cur = conn.cursor()

    cur.execute("SELECT id, nome, numero, turma, turno, curso, estado FROM alunos ORDER BY id DESC;")
    alunos = cur.fetchall()

    cur.execute("""
        SELECT e.id, e.nome, e.telefone, e.aluno_id, a.nome AS aluno, e.parentesco
        FROM encarregados e
        LEFT JOIN alunos a ON a.id = e.aluno_id
        ORDER BY e.id DESC;
    """)
    encarregados = cur.fetchall()

    cur.execute("""
        SELECT o.id, o.titulo, o.turma, TO_CHAR(o.data, 'YYYY-MM-DD') AS data,
               o.tipo, o.estado, o.testemunhas, o.descricao
        FROM ocorrencias o
        ORDER BY o.data DESC, o.id DESC;
    """)
    ocorrencias = cur.fetchall()

    for oc in ocorrencias:
        cur.execute("""
            SELECT a.id, a.nome, a.turma
            FROM ocorrencia_alunos oa
            JOIN alunos a ON a.id = oa.aluno_id
            WHERE oa.ocorrencia_id = %s;
        """, (oc["id"],))
        associated = cur.fetchall()
        oc["alunos_ids"] = [x["id"] for x in associated]
        oc["alunos_nomes"] = ", ".join(x["nome"] for x in associated) if associated else "—"

    cur.execute("""
        SELECT m.id, m.medida, m.aluno_id, a.nome AS aluno, m.ocorrencia_id,
               o.titulo AS ocorrencia_titulo,
               TO_CHAR(m.data, 'YYYY-MM-DD') AS data,
               TO_CHAR(m.prazo, 'YYYY-MM-DD') AS prazo, m.estado
        FROM medidas m
        LEFT JOIN alunos a ON a.id = m.aluno_id
        LEFT JOIN ocorrencias o ON o.id = m.ocorrencia_id
        ORDER BY m.id DESC;
    """)
    medidas = cur.fetchall()

    cur.execute("""
        SELECT c.id, c.encarregado_id, e.nome AS encarregado, c.aluno_id, a.nome AS aluno,
               TO_CHAR(c.data, 'YYYY-MM-DD') AS data, c.canal, c.resultado
        FROM contactos c
        LEFT JOIN encarregados e ON e.id = c.encarregado_id
        LEFT JOIN alunos a ON a.id = c.aluno_id
        ORDER BY c.data DESC, c.id DESC;
    """)
    contactos = cur.fetchall()

    cur.execute("""
        SELECT id, assunto, participantes, TO_CHAR(data, 'YYYY-MM-DD') AS data, hora, local, estado
        FROM reunioes ORDER BY data DESC, id DESC;
    """)
    reunioes = cur.fetchall()

    cur.execute("SELECT id, nome, tipo, turno, detalhe FROM estrutura ORDER BY tipo, nome;")
    estrutura = cur.fetchall()

    utilizadores = []
    if session["user"]["perfil"] == "Administrador":
        cur.execute("SELECT id, nome, email, perfil, ativo FROM utilizadores ORDER BY id ASC;")
        utilizadores = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify({
        "alunos": alunos,
        "encarregados": encarregados,
        "ocorrencias": ocorrencias,
        "medidas": medidas,
        "contactos": contactos,
        "reunioes": reunioes,
        "estrutura": estrutura,
        "utilizadores": utilizadores
    })


# =====================================================================
# HISTÓRICO INDIVIDUAL DO ALUNO (API JSON E RELATÓRIO PDF)
# =====================================================================
@app.route("/api/alunos/<int:aluno_id>/historico", methods=["GET"])
@login_required
def historico_aluno(aluno_id):
    conn = get_db()
    cur = conn.cursor()

    cur.execute("SELECT * FROM alunos WHERE id = %s;", (aluno_id,))
    aluno = cur.fetchone()
    if not aluno:
        cur.close()
        conn.close()
        return jsonify({"erro": "Aluno não encontrado."}), 404

    cur.execute("SELECT id, nome, telefone, parentesco FROM encarregados WHERE aluno_id = %s;", (aluno_id,))
    encarregados = cur.fetchall()

    cur.execute("""
        SELECT o.id, o.titulo, o.turma, TO_CHAR(o.data, 'YYYY-MM-DD') AS data,
               o.tipo, o.estado, o.testemunhas, o.descricao
        FROM ocorrencias o
        JOIN ocorrencia_alunos oa ON oa.ocorrencia_id = o.id
        WHERE oa.aluno_id = %s
        ORDER BY o.data DESC;
    """, (aluno_id,))
    ocorrencias = cur.fetchall()

    cur.execute("""
        SELECT m.id, m.medida, o.titulo AS ocorrencia_titulo,
               TO_CHAR(m.data, 'YYYY-MM-DD') AS data,
               TO_CHAR(m.prazo, 'YYYY-MM-DD') AS prazo, m.estado
        FROM medidas m
        LEFT JOIN ocorrencias o ON o.id = m.ocorrencia_id
        WHERE m.aluno_id = %s
        ORDER BY m.data DESC;
    """, (aluno_id,))
    medidas = cur.fetchall()

    cur.execute("""
        SELECT c.id, e.nome AS encarregado, TO_CHAR(c.data, 'YYYY-MM-DD') AS data, c.canal, c.resultado
        FROM contactos c
        LEFT JOIN encarregados e ON e.id = c.encarregado_id
        WHERE c.aluno_id = %s
        ORDER BY c.data DESC;
    """, (aluno_id,))
    contactos = cur.fetchall()

    cur.close()
    conn.close()

    return jsonify({
        "aluno": aluno,
        "encarregados": encarregados,
        "ocorrencias": ocorrencias,
        "medidas": medidas,
        "contactos": contactos
    })


@app.route("/alunos/<int:aluno_id>/historico/pdf", methods=["GET"])
def historico_aluno_pdf(aluno_id):
    if "user" not in session:
        return redirect(url_for("login_page"))

    conn = get_db()
    cur = conn.cursor()

    cur.execute("SELECT * FROM alunos WHERE id = %s;", (aluno_id,))
    aluno = cur.fetchone()
    if not aluno:
        cur.close()
        conn.close()
        return "Aluno não encontrado.", 404

    cur.execute("SELECT nome, telefone, parentesco FROM encarregados WHERE aluno_id = %s;", (aluno_id,))
    encarregados = cur.fetchall()

    cur.execute("""
        SELECT o.titulo, o.turma, TO_CHAR(o.data, 'DD/MM/YYYY') AS data,
               o.tipo, o.estado, o.testemunhas, o.descricao
        FROM ocorrencias o
        JOIN ocorrencia_alunos oa ON oa.ocorrencia_id = o.id
        WHERE oa.aluno_id = %s
        ORDER BY o.data DESC;
    """, (aluno_id,))
    ocorrencias = cur.fetchall()

    cur.execute("""
        SELECT m.medida, o.titulo AS ocorrencia_titulo,
               TO_CHAR(m.data, 'DD/MM/YYYY') AS data,
               TO_CHAR(m.prazo, 'DD/MM/YYYY') AS prazo, m.estado
        FROM medidas m
        LEFT JOIN ocorrencias o ON o.id = m.ocorrencia_id
        WHERE m.aluno_id = %s
        ORDER BY m.data DESC;
    """, (aluno_id,))
    medidas = cur.fetchall()

    cur.execute("""
        SELECT e.nome AS encarregado, TO_CHAR(c.data, 'DD/MM/YYYY') AS data, c.canal, c.resultado
        FROM contactos c
        LEFT JOIN encarregados e ON e.id = c.encarregado_id
        WHERE c.aluno_id = %s
        ORDER BY c.data DESC;
    """, (aluno_id,))
    contactos = cur.fetchall()

    cur.close()
    conn.close()

    return render_template(
        "historico_pdf.html",
        aluno=aluno,
        encarregados=encarregados,
        ocorrencias=ocorrencias,
        medidas=medidas,
        contactos=contactos,
        user=session["user"]
    )


# =====================================================================
# GESTÃO DE UTILIZADORES (APENAS ADMINISTRADOR)
# =====================================================================
@app.route("/api/utilizadores", methods=["POST"])
@roles_required("Administrador")
def create_user():
    data = request.get_json() or {}
    nome = (data.get("nome") or "").strip()
    email = (data.get("email") or "").strip().lower()
    senha = data.get("senha") or ""
    perfil = data.get("perfil") or ""

    if not nome or not email or not senha or not perfil:
        return jsonify({"erro": "Todos os campos (incluindo palavra-passe) são obrigatórios."}), 400
    if len(senha) < 6:
        return jsonify({"erro": "A palavra-passe deve ter pelo menos 6 caracteres."}), 400

    conn = get_db()
    cur = conn.cursor()
    try:
        cur.execute(
            "INSERT INTO utilizadores (nome, email, senha_hash, perfil) VALUES (%s, %s, %s, %s) RETURNING id;",
            (nome, email, generate_password_hash(senha), perfil)
        )
        conn.commit()
    except psycopg.IntegrityError:
        conn.rollback()
        return jsonify({"erro": "Já existe um utilizador com este email."}), 400
    finally:
        cur.close()
        conn.close()

    return jsonify({"mensagem": "Utilizador criado com sucesso."}), 201


@app.route("/api/utilizadores/<int:user_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador")
def manage_user(user_id):
    conn = get_db()
    cur = conn.cursor()

    if request.method == "DELETE":
        if user_id == session["user"]["id"]:
            return jsonify({"erro": "Não pode eliminar a sua própria conta em sessão."}), 400
        cur.execute("DELETE FROM utilizadores WHERE id = %s;", (user_id,))
        conn.commit()
        cur.close()
        conn.close()
        return jsonify({"mensagem": "Utilizador eliminado."})

    data = request.get_json() or {}
    nome = (data.get("nome") or "").strip()
    email = (data.get("email") or "").strip().lower()
    perfil = data.get("perfil") or ""
    senha = (data.get("senha") or "").strip()

    if senha:
        cur.execute(
            "UPDATE utilizadores SET nome=%s, email=%s, perfil=%s, senha_hash=%s WHERE id=%s;",
            (nome, email, perfil, generate_password_hash(senha), user_id)
        )
    else:
        cur.execute(
            "UPDATE utilizadores SET nome=%s, email=%s, perfil=%s WHERE id=%s;",
            (nome, email, perfil, user_id)
        )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Utilizador actualizado."})


# =====================================================================
# CRUD DOS MÓDULOS OPERACIONAIS (ADMINISTRADOR E COORDENADOR)
# =====================================================================
@app.route("/api/alunos", methods=["POST"])
@roles_required("Administrador", "Coordenador")
def create_aluno():
    d = request.get_json()
    conn = get_db()
    cur = conn.cursor()
    try:
        cur.execute(
            "INSERT INTO alunos (nome, numero, turma, turno, curso, estado) VALUES (%s, %s, %s, %s, %s, %s);",
            (d["nome"], d["numero"], d["turma"], d.get("turno", "Manhã"), d.get("curso", ""), d.get("estado", "Activo"))
        )
        conn.commit()
    except psycopg.IntegrityError:
        conn.rollback()
        return jsonify({"erro": "Número de processo já existe."}), 400
    finally:
        cur.close()
        conn.close()
    return jsonify({"mensagem": "Aluno registado."}), 201


@app.route("/api/alunos/<int:item_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador", "Coordenador")
def update_delete_aluno(item_id):
    conn = get_db()
    cur = conn.cursor()
    if request.method == "DELETE":
        cur.execute("DELETE FROM alunos WHERE id=%s;", (item_id,))
    else:
        d = request.get_json()
        cur.execute(
            "UPDATE alunos SET nome=%s, numero=%s, turma=%s, turno=%s, curso=%s, estado=%s WHERE id=%s;",
            (d["nome"], d["numero"], d["turma"], d.get("turno", "Manhã"), d.get("curso", ""), d.get("estado", "Activo"), item_id)
        )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Operação concluída."})


@app.route("/api/ocorrencias", methods=["POST"])
@roles_required("Administrador", "Coordenador")
def create_ocorrencia():
    d = request.get_json()
    alunos_ids = d.get("alunos_ids") or []
    if not alunos_ids:
        return jsonify({"erro": "Seleccione pelo menos um aluno envolvido."}), 400

    conn = get_db()
    cur = conn.cursor()
    cur.execute("""
        INSERT INTO ocorrencias (titulo, turma, data, tipo, estado, testemunhas, descricao, criado_por)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s) RETURNING id;
    """, (
        d["titulo"], d.get("turma", ""), d["data"], d["tipo"],
        d.get("estado", "Em análise"), d.get("testemunhas", ""), d["descricao"], session["user"]["id"]
    ))
    oc_id = cur.fetchone()["id"]

    for aid in alunos_ids:
        cur.execute("INSERT INTO ocorrencia_alunos (ocorrencia_id, aluno_id) VALUES (%s, %s) ON CONFLICT DO NOTHING;", (oc_id, int(aid)))

    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Ocorrência registada com sucesso."}), 201


@app.route("/api/ocorrencias/<int:item_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador", "Coordenador")
def update_delete_ocorrencia(item_id):
    conn = get_db()
    cur = conn.cursor()
    if request.method == "DELETE":
        cur.execute("DELETE FROM ocorrencias WHERE id=%s;", (item_id,))
    else:
        d = request.get_json()
        alunos_ids = d.get("alunos_ids") or []
        if not alunos_ids:
            return jsonify({"erro": "Seleccione pelo menos um aluno envolvido."}), 400
        cur.execute("""
            UPDATE ocorrencias SET titulo=%s, turma=%s, data=%s, tipo=%s, estado=%s, testemunhas=%s, descricao=%s
            WHERE id=%s;
        """, (d["titulo"], d.get("turma", ""), d["data"], d["tipo"], d["estado"], d.get("testemunhas", ""), d["descricao"], item_id))
        cur.execute("DELETE FROM ocorrencia_alunos WHERE ocorrencia_id=%s;", (item_id,))
        for aid in alunos_ids:
            cur.execute("INSERT INTO ocorrencia_alunos (ocorrencia_id, aluno_id) VALUES (%s, %s);", (item_id, int(aid)))
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Ocorrência actualizada."})


@app.route("/api/medidas", methods=["POST"])
@roles_required("Administrador", "Coordenador")
def create_medida():
    d = request.get_json()
    oc_id = int(d["ocorrencia_id"]) if d.get("ocorrencia_id") else None
    prazo = d.get("prazo") or None
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO medidas (medida, aluno_id, ocorrencia_id, data, prazo, estado) VALUES (%s, %s, %s, %s, %s, %s);",
        (d["medida"], int(d["aluno_id"]), oc_id, d["data"], prazo, d["estado"])
    )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Medida registada."}), 201


@app.route("/api/medidas/<int:item_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador", "Coordenador")
def update_delete_medida(item_id):
    conn = get_db()
    cur = conn.cursor()
    if request.method == "DELETE":
        cur.execute("DELETE FROM medidas WHERE id=%s;", (item_id,))
    else:
        d = request.get_json()
        oc_id = int(d["ocorrencia_id"]) if d.get("ocorrencia_id") else None
        prazo = d.get("prazo") or None
        cur.execute(
            "UPDATE medidas SET medida=%s, aluno_id=%s, ocorrencia_id=%s, data=%s, prazo=%s, estado=%s WHERE id=%s;",
            (d["medida"], int(d["aluno_id"]), oc_id, d["data"], prazo, d["estado"], item_id)
        )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Medida actualizada."})


@app.route("/api/encarregados", methods=["POST"])
@roles_required("Administrador", "Coordenador")
def create_encarregado():
    d = request.get_json()
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO encarregados (nome, telefone, aluno_id, parentesco) VALUES (%s, %s, %s, %s);",
        (d["nome"], d["telefone"], int(d["aluno_id"]), d.get("parentesco", ""))
    )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Encarregado registado."}), 201


@app.route("/api/encarregados/<int:item_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador", "Coordenador")
def update_delete_encarregado(item_id):
    conn = get_db()
    cur = conn.cursor()
    if request.method == "DELETE":
        cur.execute("DELETE FROM encarregados WHERE id=%s;", (item_id,))
    else:
        d = request.get_json()
        cur.execute(
            "UPDATE encarregados SET nome=%s, telefone=%s, aluno_id=%s, parentesco=%s WHERE id=%s;",
            (d["nome"], d["telefone"], int(d["aluno_id"]), d.get("parentesco", ""), item_id)
        )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Encarregado actualizado."})


@app.route("/api/contactos", methods=["POST"])
@roles_required("Administrador", "Coordenador")
def create_contacto():
    d = request.get_json()
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO contactos (encarregado_id, aluno_id, data, canal, resultado) VALUES (%s, %s, %s, %s, %s);",
        (int(d["encarregado_id"]), int(d["aluno_id"]), d["data"], d["canal"], d["resultado"])
    )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Contacto registado."}), 201


@app.route("/api/contactos/<int:item_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador", "Coordenador")
def update_delete_contacto(item_id):
    conn = get_db()
    cur = conn.cursor()
    if request.method == "DELETE":
        cur.execute("DELETE FROM contactos WHERE id=%s;", (item_id,))
    else:
        d = request.get_json()
        cur.execute(
            "UPDATE contactos SET encarregado_id=%s, aluno_id=%s, data=%s, canal=%s, resultado=%s WHERE id=%s;",
            (int(d["encarregado_id"]), int(d["aluno_id"]), d["data"], d["canal"], d["resultado"], item_id)
        )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Contacto actualizado."})


@app.route("/api/reunioes", methods=["POST"])
@roles_required("Administrador", "Coordenador")
def create_reuniao():
    d = request.get_json()
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO reunioes (assunto, participantes, data, hora, local, estado) VALUES (%s, %s, %s, %s, %s, %s);",
        (d["assunto"], d["participantes"], d["data"], d["hora"], d.get("local", ""), d["estado"])
    )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Reunião agendada."}), 201


@app.route("/api/reunioes/<int:item_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador", "Coordenador")
def update_delete_reuniao(item_id):
    conn = get_db()
    cur = conn.cursor()
    if request.method == "DELETE":
        cur.execute("DELETE FROM reunioes WHERE id=%s;", (item_id,))
    else:
        d = request.get_json()
        cur.execute(
            "UPDATE reunioes SET assunto=%s, participantes=%s, data=%s, hora=%s, local=%s, estado=%s WHERE id=%s;",
            (d["assunto"], d["participantes"], d["data"], d["hora"], d.get("local", ""), d["estado"], item_id)
        )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Reunião actualizada."})


@app.route("/api/estrutura", methods=["POST"])
@roles_required("Administrador", "Coordenador")
def create_estrutura():
    d = request.get_json()
    conn = get_db()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO estrutura (nome, tipo, turno, detalhe) VALUES (%s, %s, %s, %s);",
        (d["nome"], d["tipo"], d.get("turno", "Manhã"), d.get("detalhe", ""))
    )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Estrutura registada."}), 201


@app.route("/api/estrutura/<int:item_id>", methods=["PUT", "DELETE"])
@roles_required("Administrador", "Coordenador")
def update_delete_estrutura(item_id):
    conn = get_db()
    cur = conn.cursor()
    if request.method == "DELETE":
        cur.execute("DELETE FROM estrutura WHERE id=%s;", (item_id,))
    else:
        d = request.get_json()
        cur.execute(
            "UPDATE estrutura SET nome=%s, tipo=%s, turno=%s, detalhe=%s WHERE id=%s;",
            (d["nome"], d["tipo"], d.get("turno", "Manhã"), d.get("detalhe", ""), item_id)
        )
    conn.commit()
    cur.close()
    conn.close()
    return jsonify({"mensagem": "Estrutura actualizada."})


if __name__ == "__main__":
    init_default_users()
    app.run(debug=True, host="0.0.0.0", port=5000)
