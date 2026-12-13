/* ==========================================================
   CADERNETA DIGITAL — Cliente Frontend conectado ao Flask/PostgreSQL
   ========================================================== */

let currentUser = null;
let db = {
  alunos: [],
  encarregados: [],
  ocorrencias: [],
  medidas: [],
  contactos: [],
  reunioes: [],
  estrutura: [],
  utilizadores: []
};
let currentView = "dashboard";
let editingRecord = null;

const pageContent = document.getElementById("pageContent");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalFields = document.getElementById("modalFields");
const recordForm = document.getElementById("recordForm");
const historyBackdrop = document.getElementById("historyBackdrop");
const historyContent = document.getElementById("historyContent");
const toast = document.getElementById("toast");

function escapeHTML(value = "") {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

function formatDate(date) {
  if (!date) return "—";
  return new Date(`${date}T00:00:00`).toLocaleDateString("pt-PT");
}

function canWrite() {
  return currentUser && ["Administrador", "Coordenador"].includes(currentUser.perfil);
}

function isAdmin() {
  return currentUser && currentUser.perfil === "Administrador";
}

// 1. INICIALIZAÇÃO E CARREGAMENTO DE DADOS
async function initApp() {
  const res = await fetch("/api/me");
  if (res.status === 401) {
    window.location.href = "/login";
    return;
  }
  const data = await res.json();
  currentUser = data.utilizador;
  await fetchAllData();
  renderView();
}

async function fetchAllData() {
  const res = await fetch("/api/dados");
  if (res.status === 401) {
    window.location.href = "/login";
    return;
  }
  db = await res.json();
}

// 2. DEFINIÇÃO DE FORMULÁRIOS
const formDefinitions = {
  alunos: {
    title: "Registar aluno",
    description: "Introduza os dados de identificação do aluno.",
    fields: [
      ["nome", "Nome completo", "text", true, "Ex.: Ana Manuel"],
      ["numero", "Número de processo", "text", true, "Ex.: 2026-004"],
      ["turma", "Turma", "selectTurmas", true],
      ["turno", "Turno", "select", true, ["Manhã", "Tarde", "Noite"]],
      ["curso", "Curso", "selectCursos", false],
      ["estado", "Estado", "select", false, ["Activo", "Inactivo"]]
    ]
  },
  encarregados: {
    title: "Registar encarregado",
    description: "Associe o encarregado de educação ao aluno.",
    fields: [
      ["nome", "Nome do encarregado", "text", true],
      ["telefone", "Telefone", "tel", true],
      ["aluno_id", "Aluno associado", "selectStudents", true],
      ["parentesco", "Grau de parentesco", "text", false, "Ex.: Mãe, Pai, Tutor"]
    ]
  },
  ocorrencias: {
    title: "Registar ocorrência",
    description: "Seleccione um ou vários alunos envolvidos e descreva os factos.",
    fields: [
      ["titulo", "Título da ocorrência", "text", true, "Resumo do acontecimento"],
      ["turma", "Turma(s) envolvida(s)", "text", true, "Ex.: 10.ª A"],
      ["data", "Data da ocorrência", "date", true],
      ["tipo", "Tipo de ocorrência", "select", true, ["Atraso", "Falta", "Comportamento", "Conflito", "Outro"]],
      ["estado", "Estado", "select", true, ["Em análise", "Resolvida", "Encaminhada"]],
      ["alunos_ids", "Alunos envolvidos (seleccione um ou vários)", "multiStudents", true, null, true],
      ["testemunhas", "Testemunhas / Intervenientes", "text", false, "Ex.: Prof. Carlos Silva, Func. Pedro Neto", true],
      ["descricao", "Descrição detalhada", "textarea", true, "Descreva os acontecimentos.", true]
    ]
  },
  medidas: {
    title: "Registar medida",
    description: "Registe a decisão disciplinar e acompanhe o cumprimento.",
    fields: [
      ["medida", "Medida aplicada", "text", true],
      ["aluno_id", "Aluno", "selectStudents", true],
      ["ocorrencia_id", "Ocorrência associada (opcional)", "selectOccurrences", false],
      ["data", "Data de aplicação", "date", true],
      ["prazo", "Prazo de cumprimento", "date", false],
      ["estado", "Estado", "select", true, ["Pendente", "Em acompanhamento", "Concluída"]]
    ]
  },
  contactos: {
    title: "Registar contacto",
    description: "Documente os contactos realizados com os encarregados.",
    fields: [
      ["encarregado_id", "Encarregado de educação", "selectGuardians", true],
      ["aluno_id", "Aluno", "selectStudents", true],
      ["data", "Data do contacto", "date", true],
      ["canal", "Meio de contacto", "select", true, ["Telefone", "Presencial", "Mensagem", "Email"]],
      ["resultado", "Resultado / observações", "textarea", true, "Resumo da comunicação.", true]
    ]
  },
  reunioes: {
    title: "Agendar reunião",
    description: "Registe uma reunião de acompanhamento.",
    fields: [
      ["assunto", "Assunto", "text", true],
      ["participantes", "Participantes", "text", true, "Ex.: Encarregado, aluno, professor"],
      ["data", "Data", "date", true],
      ["hora", "Hora", "time", true],
      ["local", "Local", "text", false],
      ["estado", "Estado", "select", true, ["Agendada", "Realizada", "Cancelada"]]
    ]
  },
  estrutura: {
    title: "Adicionar curso ou turma",
    description: "Organize a estrutura escolar.",
    fields: [
      ["nome", "Nome", "text", true],
      ["tipo", "Tipo de registo", "select", true, ["Curso", "Turma"]],
      ["turno", "Turno (para Turmas)", "select", false, ["Manhã", "Tarde", "Noite"]],
      ["detalhe", "Descrição / curso associado", "text", false]
    ]
  },
  utilizadores: {
    title: "Adicionar utilizador",
    description: "Crie uma conta de acesso com palavra-passe e perfil.",
    fields: [
      ["nome", "Nome completo", "text", true],
      ["email", "Email institucional", "email", true],
      ["senha", "Palavra-passe (mín. 6 caracteres)", "password", true],
      ["perfil", "Perfil de acesso", "select", true, ["Administrador", "Coordenador", "Direcção", "Consulta"]]
    ]
  }
};

function buildField(field, editingData = null) {
  const [name, label, type, required, extra, full] = field;
  const isFull = full || type === "textarea" || type === "multiStudents";
  const req = required ? "required" : "";
  let control = "";

  if (type === "multiStudents") {
    const selectedIds = editingData?.alunos_ids || [];
    control = `<div class="multi-check-box">${
      db.alunos.length
        ? db.alunos.map(a => `
          <label class="multi-check-item">
            <input type="checkbox" name="alunos_ids" value="${a.id}" ${selectedIds.includes(a.id) ? "checked" : ""}>
            <span>${escapeHTML(a.nome)} (${escapeHTML(a.turma)})</span>
          </label>`).join("")
        : "<small>Nenhum aluno registado.</small>"
    }</div>`;
  } else if (type === "select" || type === "selectTurmas" || type === "selectCursos") {
    let options = [];
    if (type === "select") options = extra.map(v => ({ value: v, text: v }));
    if (type === "selectTurmas") options = db.estrutura.filter(e => e.tipo === "Turma").map(e => ({ value: e.nome, text: e.nome }));
    if (type === "selectCursos") options = db.estrutura.filter(e => e.tipo === "Curso").map(e => ({ value: e.nome, text: e.nome }));
    control = `<select name="${name}" ${req}><option value="">Seleccione...</option>${
      options.map(o => `<option value="${escapeHTML(o.value)}">${escapeHTML(o.text)}</option>`).join("")
    }</select>`;
  } else if (type === "selectStudents") {
    control = `<select name="${name}" ${req}><option value="">Seleccione o aluno...</option>${
      db.alunos.map(a => `<option value="${a.id}">${escapeHTML(a.nome)} (${escapeHTML(a.turma)})</option>`).join("")
    }</select>`;
  } else if (type === "selectGuardians") {
    control = `<select name="${name}" ${req}><option value="">Seleccione o encarregado...</option>${
      db.encarregados.map(g => `<option value="${g.id}">${escapeHTML(g.nome)}</option>`).join("")
    }</select>`;
  } else if (type === "selectOccurrences") {
    control = `<select name="${name}" ${req}><option value="">Nenhuma / Geral</option>${
      db.ocorrencias.map(o => `<option value="${o.id}">${escapeHTML(o.titulo)} (${formatDate(o.data)})</option>`).join("")
    }</select>`;
  } else if (type === "textarea") {
    control = `<textarea name="${name}" placeholder="${escapeHTML(extra || "")}" ${req}></textarea>`;
  } else {
    const placeholder = typeof extra === "string" ? `placeholder="${escapeHTML(extra)}"` : "";
    const value = type === "date" && name === "data" ? `value="${todayISO()}"` : "";
    const isPasswordEdit = type === "password" && editingData;
    control = `<input type="${type}" name="${name}" ${placeholder} ${value} ${isPasswordEdit ? "" : req}>`;
  }

  const labelText = (type === "password" && editingData)
    ? "Nova palavra-passe (deixe em branco para manter)"
    : `${label}${required ? " *" : ""}`;

  return `<div class="field ${isFull ? "full" : ""}"><label>${escapeHTML(labelText)}</label>${control}</div>`;
}

// 3. MODAIS DE CRIAÇÃO/EDIÇÃO E SUBMISSÃO À API
function openModal(module, record = null) {
  const definition = formDefinitions[module];
  if (!definition) return;
  editingRecord = record ? { module, id: record.id } : null;
  document.getElementById("modalTitle").textContent = record ? "Editar registo" : definition.title;
  document.getElementById("modalDescription").textContent = definition.description;
  modalFields.innerHTML = definition.fields.map(f => buildField(f, record)).join("");

  if (record) {
    Object.entries(record).forEach(([key, value]) => {
      if (key === "alunos_ids") return;
      const input = recordForm.elements.namedItem(key);
      if (input && value !== null) input.value = value;
    });
  }
  modalBackdrop.classList.add("show");
  modalBackdrop.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modalBackdrop.classList.remove("show");
  modalBackdrop.setAttribute("aria-hidden", "true");
  recordForm.reset();
  editingRecord = null;
}

recordForm.addEventListener("submit", async event => {
  event.preventDefault();
  const module = editingRecord?.module || currentView;
  const formData = new FormData(recordForm);
  const payload = Object.fromEntries(formData.entries());

  if (module === "ocorrencias") {
    payload.alunos_ids = formData.getAll("alunos_ids").map(Number);
    if (!payload.alunos_ids.length) {
      return showToast("Seleccione pelo menos um aluno envolvido.");
    }
  }

  const url = editingRecord ? `/api/${module}/${editingRecord.id}` : `/api/${module}`;
  const method = editingRecord ? "PUT" : "POST";

  const res = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await res.json();

  if (!res.ok) {
    return showToast(data.erro || "Erro ao guardar registo.");
  }

  closeModal();
  await fetchAllData();
  renderView();
  showToast(data.mensagem || "Operação concluída.");
});

// 4. HISTÓRICO INDIVIDUAL DO ALUNO
let currentHistoryStudentId = null;

async function openStudentHistory(alunoId) {
  currentHistoryStudentId = alunoId;
  const res = await fetch(`/api/alunos/${alunoId}/historico`);
  const data = await res.json();
  if (!res.ok) return showToast(data.erro || "Erro ao carregar histórico.");

  const { aluno, encarregados, ocorrencias, medidas, contactos } = data;
  document.getElementById("historyTitle").textContent = `Histórico: ${aluno.nome}`;
  document.getElementById("historySubtitle").textContent = `Processo ${aluno.numero} • Turma ${aluno.turma} • Turno ${aluno.turno || "Manhã"} (${aluno.curso || "Sem curso"})`;

  historyContent.innerHTML = `
    <div class="history-section">
      <h3>Encarregados de Educação (${encarregados.length})</h3>
      ${encarregados.length ? encarregados.map(e => `<div class="history-card"><strong>${escapeHTML(e.nome)}</strong> (${escapeHTML(e.parentesco || "Encarregado")}) — Tel.: ${escapeHTML(e.telefone)}</div>`).join("") : "<small>Sem encarregados registados.</small>"}
    </div>

    <div class="history-section">
      <h3>Ocorrências Envolvidas (${ocorrencias.length})</h3>
      ${ocorrencias.length ? ocorrencias.map(o => `
        <div class="history-card">
          <div style="display:flex;justify-content:space-between;">
            <strong>${escapeHTML(o.titulo)} (${escapeHTML(o.tipo)})</strong>
            <span class="status ${statusClass(o.estado)}">${escapeHTML(o.estado)}</span>
          </div>
          <p style="margin:5px 0;color:#526176;">${escapeHTML(o.descricao)}</p>
          <small style="color:#78869a;">Data: ${formatDate(o.data)} • Testemunhas: ${escapeHTML(o.testemunhas || "Nenhuma")}</small>
        </div>`).join("") : "<small>Nenhuma ocorrência registada para este aluno.</small>"}
    </div>

    <div class="history-section">
      <h3>Medidas Disciplinares Aplicadas (${medidas.length})</h3>
      ${medidas.length ? medidas.map(m => `
        <div class="history-card">
          <div style="display:flex;justify-content:space-between;">
            <strong>${escapeHTML(m.medida)}</strong>
            <span class="status ${statusClass(m.estado)}">${escapeHTML(m.estado)}</span>
          </div>
          <small style="color:#78869a;">Aplicada em: ${formatDate(m.data)} • Prazo: ${formatDate(m.prazo)} • Origem: ${escapeHTML(m.ocorrencia_titulo || "Geral")}</small>
        </div>`).join("") : "<small>Nenhuma medida aplicada.</small>"}
    </div>

    <div class="history-section">
      <h3>Contactos Realizados (${contactos.length})</h3>
      ${contactos.length ? contactos.map(c => `
        <div class="history-card">
          <strong>${formatDate(c.data)} — ${escapeHTML(c.canal)} (${escapeHTML(c.encarregado || "")})</strong>
          <p style="margin:4px 0 0;color:#526176;">${escapeHTML(c.resultado)}</p>
        </div>`).join("") : "<small>Nenhum contacto registado.</small>"}
    </div>
  `;

  historyBackdrop.classList.add("show");
  historyBackdrop.setAttribute("aria-hidden", "false");
}

const historyCloseBtn = document.getElementById("historyClose");
if (historyCloseBtn) {
  historyCloseBtn.addEventListener("click", () => {
    historyBackdrop.classList.remove("show");
    historyBackdrop.setAttribute("aria-hidden", "true");
  });
}

const downloadPdfBtn = document.getElementById("downloadHistoryPdf");
if (downloadPdfBtn) {
  downloadPdfBtn.addEventListener("click", () => {
    if (!currentHistoryStudentId) return;
    window.open(`/alunos/${currentHistoryStudentId}/historico/pdf`, "_blank");
  });
}

// 5. TABELAS, DASHBOARD E MÓDULOS
function statusClass(value = "") {
  const normalized = value.toLowerCase();
  if (["resolvida", "concluída", "realizada", "activo"].includes(normalized)) return "done";
  if (["pendente", "em análise", "agendada", "em acompanhamento"].includes(normalized)) return "pending";
  if (["cancelada", "inactivo"].includes(normalized)) return "urgent";
  return "open";
}

function renderTable(module, columns) {
  const records = db[module] || [];
  if (!records.length) {
    return `<div class="empty-state"><i data-lucide="folder-open"></i><div>Ainda não existem registos neste módulo.</div></div>`;
  }

  const allowEdit = module === "utilizadores" ? isAdmin() : canWrite();
  const showActionsCol = allowEdit || module === "alunos";

  return `<div class="table-wrap"><table class="data-table"><thead><tr>${columns.map(col => `<th>${escapeHTML(col.label)}</th>`).join("")}${showActionsCol ? "<th>Acções</th>" : ""}</tr></thead><tbody>
    ${records.map(record => `<tr>${columns.map(col => {
      const value = record[col.key] || "—";
      return `<td>${col.status ? `<span class="status ${statusClass(value)}">${escapeHTML(value)}</span>` : escapeHTML(value)}</td>`;
    }).join("")}
    ${showActionsCol ? `<td><div class="row-actions">
      ${module === "alunos" ? `<button title="Ver histórico do aluno" data-history="${record.id}"><i data-lucide="file-text"></i></button>` : ""}
      ${allowEdit ? `
        <button title="Editar" data-action="edit" data-module="${module}" data-id="${record.id}"><i data-lucide="pencil"></i></button>
        <button title="Eliminar" data-action="delete" data-module="${module}" data-id="${record.id}"><i data-lucide="trash-2"></i></button>
      ` : ""}
    </div></td>` : ""}</tr>`).join("")}
  </tbody></table></div>`;
}

function renderDashboard() {
  const totalStudents = db.alunos.length;
  const totalOccurrences = db.ocorrencias.length;
  const pendingMeasures = db.medidas.filter(item => item.estado !== "Concluída").length;
  const meetings = db.reunioes.filter(item => item.estado === "Agendada").length;

  const types = ["Atraso", "Falta", "Comportamento", "Conflito", "Outro"];
  const counts = types.map(type => db.ocorrencias.filter(item => item.tipo === type).length);
  const maxCount = Math.max(1, ...counts);

  const activities = [
    ...db.ocorrencias.map(item => ({ title: "Ocorrência registada", detail: `${item.titulo} — ${item.alunos_nomes}`, date: item.data, icon: "alert-circle" })),
    ...db.reunioes.map(item => ({ title: "Reunião agendada", detail: item.assunto, date: item.data, icon: "calendar" }))
  ].sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 5);

  return `
    <div class="page-heading">
      <div><h1>Dashboard</h1><p>Sessão iniciada como <strong>${escapeHTML(currentUser.nome)}</strong> (${escapeHTML(currentUser.perfil)}).</p></div>
      <div class="heading-actions">
        <button class="button button-light" data-view-action="relatorios"><i data-lucide="file-chart-line"></i> Ver relatórios</button>
        ${canWrite() ? `<button class="button button-primary" data-add="ocorrencias"><i data-lucide="plus"></i> Nova ocorrência</button>` : ""}
      </div>
    </div>

    <div class="stats-grid">
      <article class="stat-card"><div class="stat-top"><span>Total de alunos</span><span class="stat-icon blue"><i data-lucide="users"></i></span></div><div class="stat-value">${totalStudents}</div><div class="stat-note">Alunos registados</div></article>
      <article class="stat-card"><div class="stat-top"><span>Ocorrências</span><span class="stat-icon orange"><i data-lucide="alert-triangle"></i></span></div><div class="stat-value">${totalOccurrences}</div><div class="stat-note">Registos escolares</div></article>
      <article class="stat-card"><div class="stat-top"><span>Medidas pendentes</span><span class="stat-icon purple"><i data-lucide="scale"></i></span></div><div class="stat-value">${pendingMeasures}</div><div class="stat-note">Por acompanhar</div></article>
      <article class="stat-card"><div class="stat-top"><span>Reuniões</span><span class="stat-icon green"><i data-lucide="calendar-check"></i></span></div><div class="stat-value">${meetings}</div><div class="stat-note">Agendadas</div></article>
    </div>

    <div class="dashboard-grid">
      <div>
        <section class="panel">
          <div class="panel-heading"><div><h2>Visão geral das ocorrências</h2><p>Distribuição por categoria</p></div><span class="status open">Total: ${totalOccurrences}</span></div>
          <div class="chart">${types.map((type, index) => `<div class="chart-column"><div class="chart-bar" style="height:${Math.max(5, counts[index] / maxCount * 125)}px"></div><small>${type}</small></div>`).join("")}</div>
        </section>
      </div>
      <div>
        <section class="panel">
          <div class="panel-heading"><div><h2>Actividade recente</h2><p>Últimos registos na base de dados</p></div></div>
          <div class="activity-list">${activities.length ? activities.map(item => `<div class="activity"><div class="activity-icon"><i data-lucide="${item.icon}"></i></div><div><strong>${escapeHTML(item.title)}</strong><p>${escapeHTML(item.detail)}</p></div><time>${formatDate(item.date)}</time></div>`).join("") : `<div class="empty-state">Sem actividade recente.</div>`}</div>
        </section>
      </div>
    </div>`;
}

const views = {
  alunos: { title: "Alunos", subtitle: "Consulte o histórico individual ou registe novos alunos.", module: "alunos", columns: [["nome","Nome"],["numero","N.º Processo"],["turma","Turma"],["turno","Turno"],["curso","Curso"],["estado","Estado",true]] },
  encarregados: { title: "Encarregados de educação", subtitle: "Encarregados e alunos associados.", module: "encarregados", columns: [["nome","Nome"],["telefone","Telefone"],["aluno","Aluno associado"],["parentesco","Parentesco"]] },
  ocorrencias: { title: "Ocorrências escolares", subtitle: "Ocorrências com um ou vários alunos associados e testemunhas.", module: "ocorrencias", columns: [["titulo","Ocorrência"],["alunos_nomes","Alunos envolvidos"],["turma","Turma"],["data","Data"],["tipo","Tipo"],["estado","Estado",true]] },
  medidas: { title: "Medidas disciplinares", subtitle: "Medidas aplicadas e estado de cumprimento.", module: "medidas", columns: [["medida","Medida"],["aluno","Aluno"],["ocorrencia_titulo","Ocorrência"],["data","Aplicada em"],["prazo","Prazo"],["estado","Estado",true]] },
  contactos: { title: "Contactos", subtitle: "Comunicações com os encarregados de educação.", module: "contactos", columns: [["encarregado","Encarregado"],["aluno","Aluno"],["data","Data"],["canal","Canal"],["resultado","Observações"]] },
  reunioes: { title: "Reuniões", subtitle: "Reuniões de acompanhamento.", module: "reunioes", columns: [["assunto","Assunto"],["participantes","Participantes"],["data","Data"],["hora","Hora"],["local","Local"],["estado","Estado",true]] },
  estrutura: { title: "Turmas e cursos", subtitle: "Cursos, turmas e turnos da instituição.", module: "estrutura", columns: [["nome","Designação"],["tipo","Tipo"],["turno","Turno"],["detalhe","Descrição"]] },
  utilizadores: { title: "Utilizadores e permissões", subtitle: "Gestão de contas e perfis de acesso (Administrador).", module: "utilizadores", columns: [["nome","Nome"],["email","Email"],["perfil","Perfil"]] }
};

function renderModule(viewKey) {
  const view = views[viewKey];
  if (viewKey === "utilizadores" && !isAdmin()) {
    return `<div class="notice-box">Acesso restrito ao perfil Administrador.</div>`;
  }
  const columns = view.columns.map(([key, label, status]) => ({ key, label, status }));
  const showAdd = viewKey === "utilizadores" ? isAdmin() : canWrite();

  return `
    <div class="page-heading">
      <div><h1>${view.title}</h1><p>${view.subtitle}</p></div>
      <div class="heading-actions">
        ${showAdd ? `<button class="button button-primary" data-add="${view.module}"><i data-lucide="plus"></i> Novo registo</button>` : ""}
      </div>
    </div>
    ${renderTable(view.module, columns)}`;
}

function renderReports() {
  const total = db.ocorrencias.length;
  const resolved = db.ocorrencias.filter(item => item.estado === "Resolvida").length;
  const pending = db.medidas.filter(item => item.estado !== "Concluída").length;
  const byType = ["Atraso", "Falta", "Comportamento", "Conflito", "Outro"].map(type => ({
    type, count: db.ocorrencias.filter(item => item.tipo === type).length
  }));
  return `<div class="page-heading"><div><h1>Relatórios e indicadores</h1><p>Resumo consolidado a partir do PostgreSQL.</p></div></div>
    <div class="stats-grid">
      <article class="stat-card"><div class="stat-top">Total de ocorrências</div><div class="stat-value">${total}</div></article>
      <article class="stat-card"><div class="stat-top">Ocorrências resolvidas</div><div class="stat-value">${resolved}</div></article>
      <article class="stat-card"><div class="stat-top">Medidas pendentes</div><div class="stat-value">${pending}</div></article>
      <article class="stat-card"><div class="stat-top">Alunos registados</div><div class="stat-value">${db.alunos.length}</div></article>
    </div>
    <section class="panel"><div class="panel-heading"><div><h2>Ocorrências por categoria</h2></div></div>
      ${byType.map(item => `<div style="display:grid;grid-template-columns:130px 1fr 30px;gap:12px;align-items:center;margin:14px 0;font-size:11px"><span>${item.type}</span><div style="height:8px;background:#edf1f6;border-radius:8px;overflow:hidden"><div style="height:100%;width:${total ? item.count / total * 100 : 0}%;background:#3478d4;border-radius:8px"></div></div><strong>${item.count}</strong></div>`).join("")}
    </section>`;
}

function renderView() {
  const title = currentView === "dashboard" ? "Dashboard" : currentView === "relatorios" ? "Relatórios" : views[currentView]?.title || "";
  document.getElementById("breadcrumbCurrent").textContent = title;

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.view === currentView);
  });

  if (currentView === "dashboard") pageContent.innerHTML = renderDashboard();
  else if (views[currentView]) pageContent.innerHTML = renderModule(currentView);
  else if (currentView === "relatorios") pageContent.innerHTML = renderReports();

  if (window.lucide) window.lucide.createIcons();
}

function goToView(view) {
  currentView = view;
  renderView();
  document.getElementById("sidebar").classList.remove("open");
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => goToView(button.dataset.view));
});

pageContent.addEventListener("click", async event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) return openModal(addButton.dataset.add);

  const viewButton = event.target.closest("[data-view-action]");
  if (viewButton) return goToView(viewButton.dataset.viewAction);

  const histButton = event.target.closest("[data-history]");
  if (histButton) return openStudentHistory(histButton.dataset.history);

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    const { action, module, id } = actionButton.dataset;
    const record = db[module].find(item => String(item.id) === String(id));
    if (!record) return;

    if (action === "edit") openModal(module, record);
    if (action === "delete") {
      if (confirm("Tem a certeza de que pretende eliminar este registo?")) {
        const res = await fetch(`/api/${module}/${id}`, { method: "DELETE" });
        const data = await res.json();
        if (!res.ok) return showToast(data.erro || "Erro ao eliminar.");
        await fetchAllData();
        renderView();
        showToast("Registo eliminado.");
      }
    }
  }
});

document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", event => {
  if (event.target === modalBackdrop) closeModal();
});

document.getElementById("openSidebar").addEventListener("click", () => document.getElementById("sidebar").classList.add("open"));
document.getElementById("closeSidebar").addEventListener("click", () => document.getElementById("sidebar").classList.remove("open"));

document.getElementById("globalSearch").addEventListener("input", event => {
  const term = event.target.value.toLocaleLowerCase("pt");
  document.querySelectorAll(".data-table tbody tr").forEach(row => {
    row.style.display = row.textContent.toLocaleLowerCase("pt").includes(term) ? "" : "none";
  });
});

initApp();
