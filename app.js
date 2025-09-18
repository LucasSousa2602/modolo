const calc = require("./cauculadora");

console.log(calc.somar(10, 5))

// app.js

const saudacao = require("./saudacao");

console.log(saudacao.digaOi("lucas"))
console.log(saudacao.digaTchau("lucas"))



const retangulo = require('./retangulo');
const circulo = require('./circulo');

console.log("Área do Retângulo (5x10):", retangulo.calculaAreaRetangulo(5, 10));
console.log("Perímetro do Retângulo (5x10):", retangulo.calculaPerimetroRetangulo(5, 10));

console.log("Área do Círculo (raio 7):", circulo.calculaAreaCirculo(7).toFixed(2));
console.log("Circunferência do Círculo (raio 7):", circulo.calculaCircunferencia(7).toFixed(2));



const validacoes = require('./validacoes');

console.log("Email válido?", validacoes.verificaEmail("teste@email.com"));
console.log("Email válido?", validacoes.verificaEmail("teste.com"));       

console.log("É número?", validacoes.verificaNumero(123));                
console.log("É número?", validacoes.verificaNumero("abc"));                

console.log("É nome válido?", validacoes.verificaNome("Lucas Sousa"));     
console.log("É nome válido?", validacoes.verificaNome("   "));            

console.log("Senha válida?", validacoes.verificaSenha("abc12345"));       
console.log("Senha válida?", validacoes.verificaSenha("abcdef"));          



