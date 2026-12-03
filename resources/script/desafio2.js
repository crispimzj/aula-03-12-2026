function dividir(num1, num2) {
  if (num2 === 0) {
    throw new Error("Não é possível dividir por zero!");
  }
  return num1 / num2;
}

try {
  let resultado = dividir(10, 2);
  console.log("Resultado:", resultado);
} catch (erro) {
  console.log("Erro:", erro.message);
}

try {
  let resultado = dividir(10, 0);
  console.log("Resultado:", resultado);
} catch (erro) {
  console.log("Erro:", erro.message);
}
