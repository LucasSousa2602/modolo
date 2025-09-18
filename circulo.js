function calculaAreaCirculo(raio) {
  return Math.PI * Math.pow(raio, 2);
}

function calculaCircunferencia(raio) {
  return 2 * Math.PI * raio;
}

module.exports = {
  calculaAreaCirculo,
  calculaCircunferencia
};