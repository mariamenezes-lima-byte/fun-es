const prompt = require('prompt-sync')();

const nome = prompt("Digite seu nome: ");
function mensagem(){
    console.log(`Olá, ${nome}! Seja bem-vindo(a)!`);
}
mensagem();