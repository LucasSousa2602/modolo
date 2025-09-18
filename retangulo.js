function calculaAreaRetangulo(altura, largura) {
  return altura * largura;
}

function calculaPerimetroRetangulo(altura, largura) {
  return 2 * (altura + largura);
}

module.exports = {
  calculaAreaRetangulo,
  calculaPerimetroRetangulo
};