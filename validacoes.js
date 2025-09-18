function verificaEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function verificaNumero(valor) {
  return typeof valor === "number" && !isNaN(valor);
}

function verificaNome(valor) {
  return typeof valor === "string" && valor.trim().length > 0;
}

function verificaSenha(senha) {
  const regex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
  return regex.test(senha);
}

module.exports = {
  verificaEmail,
  verificaNumero,
  verificaNome,
  verificaSenha
};