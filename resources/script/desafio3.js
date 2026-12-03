function fazerLogin(usuario, senha) {
  if (!usuario || usuario === "") {
    throw new Error("Usuário não pode estar vazio!");
  }
  if (!senha) {
    throw new Error("Senha não informada!");
  }
  if (senha.length < 6) {
    throw new Error("A senha deve ter pelo menos 6 caracteres!");
  }
  return "Login realizado";
}

try {
  let status = fazerLogin("aluno", "123456");
  console.log(status);
} catch (erro) {
  console.log("Erro:", erro.message);
} finally {
  console.log("Tentativa de login finalizada.");
}

try {
  let status = fazerLogin("aluno", "123");
  console.log(status);
} catch (erro) {
  console.log("Erro:", erro.message);
} finally {
  console.log("Tentativa de login finalizada.");
}
