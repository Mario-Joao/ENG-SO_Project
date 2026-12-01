const CHAVE_UTILIZADOR = "caderneta_user";
const CHAVE_STORAGE_TURMAS = "caderneta_digital_turmas";
const CHAVE_STORAGE_ALUNOS = "caderneta_digital_alunos";

// 1. Protecção de sessão e cabeçalho (compatível com app.js e dashboard.html)
const sessaoAtual = localStorage.getItem(CHAVE_UTILIZADOR);
if (!sessaoAtual) {
  window.location.href = "index.html";
} else {
  const utilizador = JSON.parse(sessaoAtual);
  const elInfo = document.getElementById("userInfo");
  if (elInfo) {
    elInfo.textContent = `${utilizador.nome} (${utilizador.perfil})`;
  }
}

const btnSair = document.getElementById("logoutBtn");
if (btnSair) {
  btnSair.addEventListener("click", () => {
    localStorage.removeItem(CHAVE_UTILIZADOR);
    window.location.href = "index.html";
  });
}

// 2. Carregamento inicial (dados/dados_ficticios.json -> localStorage)
async function inicializarDados() {
  if (!localStorage.getItem(CHAVE_STORAGE_ALUNOS) || !localStorage.getItem(CHAVE_STORAGE_TURMAS)) {
    try {
      const resposta = await fetch("dados/dados_ficticios.json");
      const dados = await resposta.json();
      localStorage.setItem(CHAVE_STORAGE_TURMAS, JSON.stringify(dados.turmas || []));
      localStorage.setItem(CHAVE_STORAGE_ALUNOS, JSON.stringify(dados.alunos || []));
    } catch (erro) {
      console.error("Erro ao carregar dados fictícios iniciais:", erro);
    }
  }
  preencherSelectTurmas();
  renderizarTabelaAlunos();
}

function obterTurmas() {
  return JSON.parse(localStorage.getItem(CHAVE_STORAGE_TURMAS)) || [];
}

function obterAlunos() {
  return JSON.parse(localStorage.getItem(CHAVE_STORAGE_ALUNOS)) || [];
}

// 3. Preencher select de turmas no formulário e no filtro
function preencherSelectTurmas() {
  const turmas = obterTurmas();
  const selectCadastro = document.getElementById("aluno-turma");
  const selectFiltro = document.getElementById("filtro-turma");

  if (selectCadastro) {
    selectCadastro.innerHTML = `<option value="">Seleccione a turma...</option>` +
      turmas.map(t => `<option value="${t.nome}">${t.nome} (${t.classe} - ${t.turno})</option>`).join("");
  }

  if (selectFiltro) {
    selectFiltro.innerHTML = `<option value="TODAS">Todas as Turmas</option>` +
      turmas.map(t => `<option value="${t.nome}">${t.nome} (${t.turno})</option>`).join("");
  }
}

// 4. Renderizar tabela de alunos com filtro por turno e turma
function renderizarTabelaAlunos() {
  const corpoTabela = document.getElementById("tabela-alunos-corpo");
  if (!corpoTabela) return;

  const filtroTurno = document.getElementById("filtro-turno")?.value || "TODOS";
  const filtroTurma = document.getElementById("filtro-turma")?.value || "TODAS";
  const alunos = obterAlunos();
  const turmas = obterTurmas();

  const filtrados = alunos.filter(aluno => {
    const infoTurma = turmas.find(t => t.nome === aluno.turma);
    const turnoAluno = aluno.turno || (infoTurma ? infoTurma.turno : "");
    const passaTurno = filtroTurno === "TODOS" || turnoAluno === filtroTurno;
    const passaTurma = filtroTurma === "TODAS" || aluno.turma === filtroTurma;
    return passaTurno && passaTurma;
  });

  if (filtrados.length === 0) {
    corpoTabela.innerHTML = `<tr><td colspan="5">Nenhum aluno encontrado para os filtros seleccionados.</td></tr>`;
    return;
  }

  corpoTabela.innerHTML = filtrados.map(a => `
    <tr>
      <td>${a.processo}</td>
      <td>${a.nome}</td>
      <td>${a.turma}</td>
      <td>${a.turno}</td>
      <td>${a.contactoEncarregado}</td>
    </tr>
  `).join("");
}

// 5. Cadastro de nova turma
const formTurma = document.getElementById("form-turma");
if (formTurma) {
  formTurma.addEventListener("submit", (e) => {
    e.preventDefault();
    const turno = document.getElementById("turma-turno").value;
    const classe = document.getElementById("turma-classe").value.trim();
    const nome = document.getElementById("turma-nome").value.trim();
    const alerta = document.getElementById("alerta-turmas");

    if (!turno || !classe || !nome) {
      alerta.textContent = "Preencha turno, classe e designação da turma.";
      alerta.className = "alerta-erro";
      alerta.hidden = false;
      return;
    }

    const turmas = obterTurmas();
    if (turmas.some(t => t.nome.toLowerCase() === nome.toLowerCase() && t.turno === turno)) {
      alerta.textContent = "Esta turma já está registada neste turno.";
      alerta.className = "alerta-erro";
      alerta.hidden = false;
      return;
    }

    turmas.push({ id: Date.now(), nome, classe, turno });
    localStorage.setItem(CHAVE_STORAGE_TURMAS, JSON.stringify(turmas));

    alerta.textContent = `Turma ${nome} (${turno}) registada com sucesso.`;
    alerta.className = "alerta-sucesso";
    alerta.hidden = false;
    formTurma.reset();
    preencherSelectTurmas();
  });
}

// 6. Cadastro de novo aluno (usa validarNovoAluno do Developer)
const formAluno = document.getElementById("form-aluno");
if (formAluno) {
  formAluno.addEventListener("submit", (e) => {
    e.preventDefault();
    const nome = document.getElementById("aluno-nome").value.trim();
    const processo = document.getElementById("aluno-processo").value.trim();
    const turma = document.getElementById("aluno-turma").value;
    const contactoEncarregado = document.getElementById("aluno-contacto").value.trim();
    const alerta = document.getElementById("alerta-turmas");

    const turmas = obterTurmas();
    const turmaObj = turmas.find(t => t.nome === turma);
    const turno = turmaObj ? turmaObj.turno : "Manhã";

    const novoAluno = { processo, nome, turma, turno, contactoEncarregado };
    const alunosExistentes = obterAlunos();

    if (typeof validarNovoAluno === "function") {
      const resultado = validarNovoAluno(novoAluno, alunosExistentes);
      if (!resultado.valido) {
        alerta.textContent = resultado.mensagem;
        alerta.className = "alerta-erro";
        alerta.hidden = false;
        return;
      }
    }

    alunosExistentes.push(novoAluno);
    localStorage.setItem(CHAVE_STORAGE_ALUNOS, JSON.stringify(alunosExistentes));

    alerta.textContent = `Aluno ${nome} (Proc. ${processo}) registado com sucesso.`;
    alerta.className = "alerta-sucesso";
    alerta.hidden = false;
    formAluno.reset();
    renderizarTabelaAlunos();
  });
}

document.getElementById("filtro-turno")?.addEventListener("change", renderizarTabelaAlunos);
document.getElementById("filtro-turma")?.addEventListener("change", renderizarTabelaAlunos);

inicializarDados();