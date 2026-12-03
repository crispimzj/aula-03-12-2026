function sacar(saldo, valor) {
  if (valor <= 0) {
    throw new Error("Valor inválido!");
  }
  if (valor > saldo) {
    throw new Error("Saldo insuficiente!");
  }
  return saldo - valor;
}

try {
  let resultado = sacar(100, 50);
  console.log("Novo saldo:", resultado);
} catch (erro) {
  console.log("Erro:", erro.message);
}

try {
  let resultado = sacar(100, 150);
  console.log("Novo saldo:", resultado);
} catch (erro) {
  console.log("Erro:", erro.message);
}
