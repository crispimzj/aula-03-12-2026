function verificarIdade(idade) {
  if (idade < 18) {
    throw new Error("Menor de idade!");
  }
  return "Maior de idade";
}

try {
  let resultado = verificarIdade(20);
  console.log(resultado);
} catch (erro) {
  console.log("Erro:", erro.message);
}

try {
  let resultado = verificarIdade(15);
  console.log(resultado);
} catch (erro) {
  console.log("Erro:", erro.message);
}
