function cadastrarUsuario(nome, email, senha) {
  if (!nome || nome === "") {
    throw new Error("O nome não pode estar vazio!");
  }
  if (!email || !email.includes("@")) {
    throw new Error("O e-mail deve conter @!");
  }
  if (!senha || senha.length < 8) {
    throw new Error("A senha precisa ter pelo menos 8 caracteres!");
  }
  return "Usuário cadastrado com sucesso!";
}

try {
  console.log(cadastrarUsuario("", "teste@email.com", "12345678"));
} catch (erro) {
  console.log("Erro:", erro.message);
} finally {
  console.log("Cadastro finalizado.");
}

try {
  console.log(cadastrarUsuario("Maria", "testeemail.com", "12345678"));
} catch (erro) {
  console.log("Erro:", erro.message);
} finally {
  console.log("Cadastro finalizado.");
}

try {
  console.log(cadastrarUsuario("Maria", "teste@email.com", "1234"));
} catch (erro) {
  console.log("Erro:", erro.message);
} finally {
  console.log("Cadastro finalizado.");
}

try {
  console.log(cadastrarUsuario("Maria", "teste@email.com", "12345678"));
} catch (erro) {
  console.log("Erro:", erro.message);
} finally {
  console.log("Cadastro finalizado.");
}
