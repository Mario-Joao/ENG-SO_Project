/* ==========================================================
   CADERNETA DIGITAL — lógica da aplicação
   JavaScript puro, sem framework e com armazenamento local.
   ========================================================== */

/* 1. Dados iniciais e configuração */
const STORAGE_KEY = "cadernetaDigital_v1";

const initialData = {
  alunos: [
    { id: 1, nome: "Ana Manuel", numero: "2026-001", turma: "10.ª A", curso: "Informática", estado: "Activo" },
    { id: 2, nome: "Paulo António", numero: "2026-002", turma: "10.ª A", curso: "Informática", estado: "Activo" },
    { id: 3, nome: "Marta José", numero: "2026-003", turma: "11.ª B", curso: "Electrónica", estado: "Activo" }
  ],
  encarregados: [
    { id: 1, nome: "Maria Manuel", telefone: "923 000 001", aluno: "Ana Manuel", parentesco: "Mãe" },
    { id: 2, nome: "José António", telefone: "923 000 002", aluno: "Paulo António", parentesco: "Pai" }
  ],
  ocorrencias: [
    {
      id: 1,
      titulo: "Atraso recorrente",
      aluno: "Ana Manuel",
      alunos: ["Ana Manuel"],
      testemunhas: "Prof. Carlos Mendes",
      turma: "10.ª A",
      data: "2026-12-01",
      tipo: "Atraso",
      estado: "Em análise",
      descricao: "Registo de atraso à primeira aula."
    },
    {
      id: 2,
      titulo: "Conflito entre alunos",
      aluno: "Paulo António, Ana Manuel",
      alunos: ["Paulo António", "Ana Manuel"],
      testemunhas: "Marta José (11.ª B)",
      turma: "10.ª A",
      data: "2026-12-02",
      tipo: "Comportamento",
      estado: "Resolvida",
      descricao: "Situação encaminhada para acompanhamento."
    }
  ],
  medidas: [
    {
      id: 1,
      medida: "Advertência verbal",
      aluno: "Ana Manuel",
      ocorrencia: "Atraso recorrente (Ana Manuel)",
      data: "2026-12-02",
      prazo: "2026-12-09",
      estado: "Pendente"
    }
  ],
  contactos: [],
  reunioes: [],
  estrutura: [
    { id: 1, nome: "Informática", tipo: "Curso", detalhe: "Área de formação" },
    { id: 2, nome: "10.ª A", tipo: "Turma", detalhe: "Informática" },
    { id: 3, nome: "Electrónica", tipo: "Curso", detalhe: "Área de formação" }
  ],
  utilizadores: [
    { id: 1, nome: "Coordenador", email: "coordenador@escola.ao", perfil: "Coordenador" }
  ]
};

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? { ...initialData, ...JSON.parse(saved) } : structuredClone(initialData);
  } catch (error) {
    console.warn("Não foi possível ler os dados guardados:", error);
    return structuredClone(initialData);
  }
}

let db = loadData();
let currentView = "dashboard";
let editingRecord = null;

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

/* 2. Elementos da interface */
const pageContent = document.getElementById("pageContent");
const modalBackdrop = document.getElementById("modalBackdrop");
const modalFields = document.getElementById("modalFields");
const recordForm = document.getElementById("recordForm");
const toast = document.getElementById("toast");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2600);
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

/* 3. Definição dos campos de cada formulário */
const formDefinitions = {
  alunos: {
    title: "Registar aluno",
    description: "Introduza os dados de identificação do aluno.",
    fields: [
      ["nome", "Nome completo", "text", true, "Ex.: Ana Manuel"],
      ["numero", "Número de processo", "text", true, "Ex.: 2026-001"],
      ["turma", "Turma", "text", true, "Ex.: 10.ª A"],
      ["curso", "Curso", "text", false, "Nome do curso"],
      ["estado", "Estado", "select", false, ["Activo", "Inactivo"]]
    ]
  },
  encarregados: {
    title: "Registar encarregado",
    description: "Associe o encarregado de educação ao aluno.",
    fields: [
      ["nome", "Nome do encarregado", "text", true],
      ["telefone", "Telefone", "tel", true],
      ["aluno", "Aluno associado", "selectStudents", true],
      ["parentesco", "Grau de parentesco", "text", false, "Ex.: Mãe, Pai, Tutor"]
    ]
  },
  ocorrencias: {
    title: "Registar ocorrência",
    description: "Descreva o acontecimento, os alunos envolvidos e as testemunhas.",
    fields: [
      ["titulo", "Título da ocorrência", "text", true, "Resumo do acontecimento"],
      ["turma", "Turma", "text", true, "Ex.: 10.ª A"],
      ["alunos", "Alunos envolvidos (seleccione um ou mais)", "multiStudents", true, null, true],
      ["testemunhas", "Testemunhas / intervenientes", "text", false, "Ex.: Prof. Carlos, João Silva (10.ª A)", true],
      ["data", "Data da ocorrência", "date", true],
      ["tipo", "Tipo de ocorrência", "select", true, ["Atraso", "Falta", "Comportamento", "Conflito", "Outro"]],
      ["estado", "Estado", "select", true, ["Em análise", "Resolvida", "Encaminhada"]],
      ["descricao", "Descrição detalhada", "textarea", true, "Descreva os factos e o contexto da ocorrência.", true]
    ]
  },
  medidas: {
    title: "Registar medida",
    description: "Associe a decisão ao aluno/ocorrência e acompanhe o cumprimento.",
    fields: [
      ["medida", "Medida aplicada", "text", true, "Ex.: Advertência escrita"],
      ["aluno", "Aluno envolvido", "selectStudents", true],
      ["ocorrencia", "Ocorrência associada", "selectOccurrences", false],
      ["data", "Data de aplicação", "date", true],
      ["prazo", "Prazo de cumprimento", "date", false],
      ["estado", "Estado", "select", true, ["Pendente", "Em acompanhamento", "Concluída"]]
    ]
  },
  contactos: {
    title: "Registar contacto",
    description: "Documente os contactos realizados com os encarregados.",
    fields: [
      ["encarregado", "Encarregado de educação", "selectGuardians", true],
      ["aluno", "Aluno", "selectStudents", true],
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
      ["detalhe", "Descrição / curso associado", "text", false]
    ]
  },
  utilizadores: {
    title: "Adicionar utilizador",
    description: "Registe um utilizador e o seu perfil de acesso.",
    fields: [
      ["nome", "Nome completo", "text", true],
      ["email", "Email", "email", true],
      ["perfil", "Perfil", "select", true, ["Administrador", "Coordenador", "Direcção", "Consulta"]]
    ]
  }
};

function buildField(field) {
  const [name, label, type, required, extra, full] = field;
  const isFull = full || type === "textarea";
  const requiredAttr = required ? "required" : "";
  let control = "";

  if (type === "multiStudents") {
    control = `<div style="border:1px solid #dfe5ed;border-radius:7px;padding:8px 10px;max-height:125px;overflow-y:auto;display:grid;gap:6px;background:#fff">
      ${db.alunos.map(item => `
        <label style="display:flex;align-items:center;gap:8px;font-weight:500;color:#1d2939;cursor:pointer;margin:0">
          <input type="checkbox" name="${name}" value="${escapeHTML(item.nome)}" style="width:auto;margin:0">
          <span>${escapeHTML(item.nome)} <small style="color:#78869a">(${escapeHTML(item.turma)})</small></span>
        </label>
      `).join("")}
    </div>`;
  } else if (type === "select" || type === "selectStudents" || type === "selectGuardians" || type === "selectOccurrences") {
    let options = [];
    if (type === "select") options = extra;
    if (type === "selectStudents") options = db.alunos.map(item => item.nome);
    if (type === "selectGuardians") options = db.encarregados.map(item => item.nome);
    if (type === "selectOccurrences") options = db.ocorrencias.map(item => `${item.titulo} (${item.aluno})`);
    control = `<select name="${name}" ${requiredAttr}><option value="">Seleccione...</option>${options.map(option => `<option value="${escapeHTML(option)}">${escapeHTML(option)}</option>`).join("")}</select>`;
  } else if (type === "textarea") {
    control = `<textarea name="${name}" placeholder="${escapeHTML(extra || "")}" ${requiredAttr}></textarea>`;
  } else {
    const placeholder = typeof extra === "string" ? `placeholder="${escapeHTML(extra)}"` : "";
    const value = type === "date" && name === "data" ? `value="${todayISO()}"` : "";
    control = `<input type="${type}" name="${name}" ${placeholder} ${value} ${requiredAttr}>`;
  }

  return `<div class="field ${isFull ? "full" : ""}"><label>${escapeHTML(label)}${required ? " *" : ""}</label>${control}</div>`;
}

/* 4. Abrir, fechar, preencher e guardar o formulário modal */
function openModal(module, record = null) {
  const definition = formDefinitions[module];
  if (!definition) return;
  editingRecord = record ? { module, id: record.id } : null;
  document.getElementById("modalTitle").textContent = record ? "Editar registo" : definition.title;
  document.getElementById("modalDescription").textContent = definition.description;
  modalFields.innerHTML = definition.fields.map(buildField).join("");

  if (record) {
    Object.entries(record).forEach(([key, value]) => {
      if (key === "alunos" || (module === "ocorrencias" && key === "aluno")) {
        const list = Array.isArray(record.alunos)
          ? record.alunos
          : String(record.aluno || "").split(",").map(s => s.trim()).filter(Boolean);
        recordForm.querySelectorAll('input[name="alunos"]').forEach(cb => {
          cb.checked = list.includes(cb.value);
        });
        return;
      }
      const input = recordForm.elements.namedItem(key);
      if (input && input.type !== "checkbox") input.value = value;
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

recordForm.addEventListener("submit", event => {
  event.preventDefault();
  const module = editingRecord?.module || currentView;
  const formData = new FormData(recordForm);
  const record = Object.fromEntries(formData.entries());

  if (module === "ocorrencias") {
    const selectedStudents = formData.getAll("alunos");
    if (!selectedStudents.length) {
      showToast("Seleccione pelo menos um aluno envolvido.");
      return;
    }
    record.alunos = selectedStudents;
    record.aluno = selectedStudents.join(", ");
  }

  if (editingRecord) {
    const index = db[module].findIndex(item => item.id === editingRecord.id);
    if (index !== -1) db[module][index] = { ...db[module][index], ...record };
  } else {
    record.id = Date.now();
    db[module].unshift(record);
  }

  const wasEditing = Boolean(editingRecord);
  saveData();
  closeModal();
  renderView();
  showToast(wasEditing ? "Registo actualizado." : "Registo guardado com sucesso.");
});

/* 5. Tabelas, estados e acções */
function statusClass(value = "") {
  const normalized = value.toLowerCase();
  if (["resolvida", "concluída", "realizada", "activo"].includes(normalized)) return "done";
  if (["pendente", "em análise", "agendada"].includes(normalized)) return "pending";
  if (["cancelada", "inactivo"].includes(normalized)) return "urgent";
  return "open";
}

function renderTable(module, columns) {
  const records = db[module] || [];
  if (!records.length) {
    return `<div class="empty-state"><i data-lucide="folder-open"></i><div>Ainda não existem registos neste módulo.</div></div>`;
  }

  return `<div class="table-wrap"><table class="data-table"><thead><tr>${columns.map(col => `<th>${escapeHTML(col.label)}</th>`).join("")}<th>Acções</th></tr></thead><tbody>
    ${records.map(record => `<tr>${columns.map(col => {
      const value = record[col.key] || "—";
      return `<td>${col.status ? `<span class="status ${statusClass(value)}">${escapeHTML(value)}</span>` : escapeHTML(value)}</td>`;
    }).join("")}
    <td><div class="row-actions">
      ${module === "medidas" && record.estado !== "Concluída" ? `<button title="Marcar como Concluída" data-action="complete" data-module="${module}" data-id="${record.id}"><i data-lucide="check-circle"></i></button>` : ""}
      <button title="Editar" data-action="edit" data-module="${module}" data-id="${record.id}"><i data-lucide="pencil"></i></button>
      <button title="Eliminar" data-action="delete" data-module="${module}" data-id="${record.id}"><i data-lucide="trash-2"></i></button>
    </div></td></tr>`).join("")}
  </tbody></table></div>`;
}

/* 6. Dashboard */
function renderDashboard() {
  const totalStudents = db.alunos.length;
  const totalOccurrences = db.ocorrencias.length;
  const pendingMeasures = db.medidas.filter(item => item.estado !== "Concluída").length;
  const meetings = db.reunioes.filter(item => item.estado === "Agendada").length;

  const types = ["Atraso", "Falta", "Comportamento", "Conflito", "Outro"];
  const counts = types.map(type => db.ocorrencias.filter(item => item.tipo === type).length);
  const maxCount = Math.max(1, ...counts);

  const activities = [
    ...db.ocorrencias.map(item => ({ title: "Ocorrência registada", detail: `${item.titulo} — ${item.aluno}`, date: item.data, icon: "alert-circle" })),
    ...db.alunos.map(item => ({ title: "Aluno registado", detail: `${item.nome} — ${item.turma}`, date: todayISO(), icon: "user-plus" })),
    ...db.reunioes.map(item => ({ title: "Reunião agendada", detail: item.assunto, date: item.data, icon: "calendar" }))
  ].sort((a, b) => (b.date || "").localeCompare(a.date || "")).slice(0, 5);

  return `
    <div class="page-heading"><div><h1>Dashboard</h1><p>Bem-vindo à Caderneta Digital do Coordenador de Turno.</p></div>
      <div class="heading-actions"><button class="button button-light" data-view-action="relatorios"><i data-lucide="file-chart-line"></i> Ver relatórios</button><button class="button button-primary" data-add="ocorrencias"><i data-lucide="plus"></i> Nova ocorrência</button></div>
    </div>

    <div class="stats-grid">
      <article class="stat-card"><div class="stat-top"><span>Total de alunos</span><span class="stat-icon blue"><i data-lucide="users"></i></span></div><div class="stat-value">${totalStudents.toLocaleString("pt-PT")}</div><div class="stat-note">Alunos registados no sistema</div></article>
      <article class="stat-card"><div class="stat-top"><span>Ocorrências registadas</span><span class="stat-icon orange"><i data-lucide="alert-triangle"></i></span></div><div class="stat-value">${totalOccurrences.toLocaleString("pt-PT")}</div><div class="stat-note">Registos de ocorrências escolares</div></article>
      <article class="stat-card"><div class="stat-top"><span>Medidas por acompanhar</span><span class="stat-icon purple"><i data-lucide="scale"></i></span></div><div class="stat-value">${pendingMeasures}</div><div class="stat-note">Medidas ainda não concluídas</div></article>
      <article class="stat-card"><div class="stat-top"><span>Reuniões agendadas</span><span class="stat-icon green"><i data-lucide="calendar-check"></i></span></div><div class="stat-value">${meetings}</div><div class="stat-note">Reuniões com estado agendado</div></article>
    </div>

    <div class="dashboard-grid">
      <div>
        <section class="panel">
          <div class="panel-heading"><div><h2>Visão geral das ocorrências</h2><p>Distribuição por tipo de ocorrência registada</p></div><span class="status open">Total: ${totalOccurrences}</span></div>
          <div class="chart">${types.map((type, index) => `<div class="chart-column"><div class="chart-bar" style="height:${Math.max(5, counts[index] / maxCount * 125)}px" title="${counts[index]} ocorrência(s)"></div><small>${type}</small></div>`).join("")}</div>
        </section>
        <section class="panel">
          <div class="panel-heading"><div><h2>Atalhos rápidos</h2><p>Acções frequentes do coordenador</p></div></div>
          <div class="quick-grid">
            <button class="quick-action" data-add="alunos"><span><i data-lucide="user-plus"></i></span>Registar aluno</button>
            <button class="quick-action" data-add="ocorrencias"><span><i data-lucide="clipboard-plus"></i></span>Nova ocorrência</button>
            <button class="quick-action" data-add="contactos"><span><i data-lucide="phone-call"></i></span>Registar contacto</button>
            <button class="quick-action" data-add="reunioes"><span><i data-lucide="calendar-plus"></i></span>Agendar reunião</button>
          </div>
        </section>
      </div>
      <div>
        <section class="panel">
          <div class="panel-heading"><div><h2>Actividade recente</h2><p>Últimos registos na plataforma</p></div></div>
          <div class="activity-list">${activities.length ? activities.map(item => `<div class="activity"><div class="activity-icon"><i data-lucide="${item.icon}"></i></div><div><strong>${escapeHTML(item.title)}</strong><p>${escapeHTML(item.detail)}</p></div><time>${formatDate(item.date)}</time></div>`).join("") : `<div class="empty-state">Sem actividade registada.</div>`}</div>
        </section>
        <section class="panel">
          <div class="panel-heading"><div><h2>Acompanhamento</h2><p>Itens que exigem atenção</p></div></div>
          <div class="activity-list">
            <div class="activity"><div class="activity-icon"><i data-lucide="scale"></i></div><div><strong>Medidas pendentes</strong><p>${pendingMeasures} medida(s) por acompanhar.</p></div></div>
            <div class="activity"><div class="activity-icon"><i data-lucide="calendar-clock"></i></div><div><strong>Reuniões futuras</strong><p>${meetings} reunião(ões) agendada(s).</p></div></div>
          </div>
        </section>
      </div>
    </div>`;
}

/* 7. Conteúdo de cada módulo */
const views = {
  alunos: {
    title: "Alunos",
    subtitle: "Registe, consulte e actualize os dados dos alunos.",
    module: "alunos",
    columns: [["nome", "Nome"], ["numero", "N.º de processo"], ["turma", "Turma"], ["curso", "Curso"], ["estado", "Estado", true]]
  },
  encarregados: {
    title: "Encarregados de educação",
    subtitle: "Consulte os encarregados e os alunos associados.",
    module: "encarregados",
    columns: [["nome", "Nome"], ["telefone", "Telefone"], ["aluno", "Aluno associado"], ["parentesco", "Parentesco"]]
  },
  ocorrencias: {
    title: "Ocorrências escolares",
    subtitle: "Registe acontecimentos, alunos envolvidos, testemunhas e o acompanhamento.",
    module: "ocorrencias",
    columns: [["titulo", "Ocorrência"], ["aluno", "Alunos envolvidos"], ["testemunhas", "Testemunhas"], ["turma", "Turma"], ["data", "Data"], ["tipo", "Tipo"], ["estado", "Estado", true]]
  },
  medidas: {
    title: "Medidas disciplinares",
    subtitle: "Registe decisões associadas às ocorrências e acompanhe o cumprimento.",
    module: "medidas",
    columns: [["medida", "Medida"], ["aluno", "Aluno"], ["ocorrencia", "Ocorrência"], ["data", "Aplicada em"], ["prazo", "Prazo"], ["estado", "Estado", true]]
  },
  contactos: {
    title: "Contactos",
    subtitle: "Histórico de comunicações com os encarregados de educação.",
    module: "contactos",
    columns: [["encarregado", "Encarregado"], ["aluno", "Aluno"], ["data", "Data"], ["canal", "Canal"], ["resultado", "Observações"]]
  },
  reunioes: {
    title: "Reuniões",
    subtitle: "Organize reuniões de acompanhamento e consulte os respectivos estados.",
    module: "reunioes",
    columns: [["assunto", "Assunto"], ["participantes", "Participantes"], ["data", "Data"], ["hora", "Hora"], ["local", "Local"], ["estado", "Estado", true]]
  },
  estrutura: {
    title: "Turmas e cursos",
    subtitle: "Organize os cursos e as turmas da instituição.",
    module: "estrutura",
    columns: [["nome", "Designação"], ["tipo", "Tipo"], ["detalhe", "Descrição"]]
  },
  utilizadores: {
    title: "Utilizadores e permissões",
    subtitle: "Consulte os utilizadores e os seus perfis de acesso.",
    module: "utilizadores",
    columns: [["nome", "Nome"], ["email", "Email"], ["perfil", "Perfil"]]
  }
};

function renderModule(viewKey) {
  const view = views[viewKey];
  const columns = view.columns.map(([key, label, status]) => ({ key, label, status }));
  return `
    <div class="page-heading">
      <div><h1>${view.title}</h1><p>${view.subtitle}</p></div>
      <div class="heading-actions"><button class="button button-primary" data-add="${view.module}"><i data-lucide="plus"></i> Novo registo</button></div>
    </div>
    ${renderTable(view.module, columns)}`;
}

function renderReports() {
  const total = db.ocorrencias.length;
  const resolved = db.ocorrencias.filter(item => item.estado === "Resolvida").length;
  const pending = db.medidas.filter(item => item.estado !== "Concluída").length;
  const byType = ["Atraso", "Falta", "Comportamento", "Conflito", "Outro"].map(type => ({
    type,
    count: db.ocorrencias.filter(item => item.tipo === type).length
  }));
  return `<div class="page-heading"><div><h1>Relatórios e indicadores</h1><p>Resumo dos dados registados na Caderneta Digital.</p></div><button class="button button-light" id="exportData"><i data-lucide="download"></i> Exportar dados (JSON)</button></div>
    <div class="stats-grid">
      <article class="stat-card"><div class="stat-top">Total de ocorrências</div><div class="stat-value">${total}</div><div class="stat-note">Todos os registos existentes</div></article>
      <article class="stat-card"><div class="stat-top">Ocorrências resolvidas</div><div class="stat-value">${resolved}</div><div class="stat-note">Estado marcado como resolvida</div></article>
      <article class="stat-card"><div class="stat-top">Medidas pendentes</div><div class="stat-value">${pending}</div><div class="stat-note">Medidas não concluídas</div></article>
      <article class="stat-card"><div class="stat-top">Alunos registados</div><div class="stat-value">${db.alunos.length}</div><div class="stat-note">Total de alunos</div></article>
    </div>
    <section class="panel"><div class="panel-heading"><div><h2>Ocorrências por categoria</h2><p>Contagem com base nos dados actualmente registados.</p></div></div>
      ${byType.map(item => `<div style="display:grid;grid-template-columns:130px 1fr 30px;gap:12px;align-items:center;margin:14px 0;font-size:11px"><span>${item.type}</span><div style="height:8px;background:#edf1f6;border-radius:8px;overflow:hidden"><div style="height:100%;width:${total ? item.count / total * 100 : 0}%;background:#3478d4;border-radius:8px"></div></div><strong>${item.count}</strong></div>`).join("")}
    </section>
    <p class="stat-note" style="margin-top:13px">Os indicadores são calculados localmente e não substituem relatórios oficiais da instituição.</p>`;
}

/* 8. Navegação */
function renderView() {
  const title = currentView === "dashboard" ? "Dashboard" : currentView === "relatorios" ? "Relatórios" : views[currentView]?.title || "Definições";
  document.getElementById("breadcrumbCurrent").textContent = title;

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle("active", button.dataset.view === currentView);
  });

  if (currentView === "dashboard") pageContent.innerHTML = renderDashboard();
  else if (views[currentView]) pageContent.innerHTML = renderModule(currentView);
  else if (currentView === "relatorios") pageContent.innerHTML = renderReports();
  else pageContent.innerHTML = `<div class="page-heading"><div><h1>Definições</h1><p>Configurações gerais do protótipo.</p></div></div><section class="panel"><h2 style="font-size:13px">Armazenamento local</h2><p style="color:#78869a;font-size:11px;line-height:1.6">Os dados deste protótipo ficam guardados no navegador deste dispositivo. Para usar em vários computadores, será necessário desenvolver uma API e ligar uma base de dados.</p><button class="button button-light" id="resetData">Repor dados de demonstração</button></section>`;

  if (window.lucide) window.lucide.createIcons();
}

function goToView(view) {
  currentView = view;
  renderView();
  document.getElementById("sidebar").classList.remove("open");
}

/* 9. Eventos */
document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => goToView(button.dataset.view));
});

pageContent.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) return openModal(addButton.dataset.add);

  const viewButton = event.target.closest("[data-view-action]");
  if (viewButton) return goToView(viewButton.dataset.viewAction);

  const actionButton = event.target.closest("[data-action]");
  if (actionButton) {
    const { action, module, id } = actionButton.dataset;
    const record = db[module].find(item => String(item.id) === String(id));
    if (!record) return;

    if (action === "complete") {
      record.estado = "Concluída";
      saveData();
      renderView();
      showToast("Medida marcada como concluída.");
    }
    if (action === "edit") openModal(module, record);
    if (action === "delete") {
      if (confirm("Tem a certeza de que pretende eliminar este registo?")) {
        db[module] = db[module].filter(item => String(item.id) !== String(id));
        saveData();
        renderView();
        showToast("Registo eliminado.");
      }
    }
  }

  if (event.target.closest("#exportData")) exportData();
  if (event.target.closest("#resetData")) {
    if (confirm("Repor os dados de demonstração? Os registos actuais serão substituídos.")) {
      db = structuredClone(initialData);
      saveData();
      renderView();
      showToast("Dados de demonstração repostos.");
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

function exportData() {
  const blob = new Blob([JSON.stringify(db, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "caderneta-digital-dados.json";
  link.click();
  URL.revokeObjectURL(url);
  showToast("Exportação iniciada.");
}

document.getElementById("notificationButton").addEventListener("click", () => showToast("Não existem notificações novas."));
document.getElementById("helpButton").addEventListener("click", () => showToast("Área de ajuda: documentação a desenvolver."));

/* 10. Arranque */
renderView();