try {
  // O código tenta chamar uma função escrita errada ("alertt" com dois 't')
  alertt("Bem-vindo!");
} catch (err) {
  // Captura o ReferenceError e exibe a mensagem na tela ou console
  console.log(err.name + ": " + err.message);
}
