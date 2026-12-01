function validarNovoAluno(novoAluno, listaAlunosExistentes) {
  if (!novoAluno.nome || novoAluno.nome.length < 3) {
    return { valido: false, mensagem: "Indique o nome completo do aluno (mínimo de 3 caracteres)." };
  }
  if (!novoAluno.processo) {
    return { valido: false, mensagem: "O número de processo do aluno é obrigatório." };
  }
  if (!novoAluno.turma) {
    return { valido: false, mensagem: "Seleccione uma turma válida para o aluno." };
  }
  if (!novoAluno.contactoEncarregado || novoAluno.contactoEncarregado.length < 9) {
    return { valido: false, mensagem: "Indique um contacto telefónico fictício válido para o encarregado." };
  }
  const processoDuplicado = listaAlunosExistentes.some(
    (aluno) => aluno.processo.toLowerCase() === novoAluno.processo.toLowerCase()
  );
  if (processoDuplicado) {
    return { valido: false, mensagem: `Já existe um aluno registado com o número de processo ${novoAluno.processo}.` };
  }
  return { valido: true, mensagem: "" };
}