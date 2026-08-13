const prompt = require('prompt-sync')();


const nome = prompt('Digite seu nome: ');
const idade = prompt('Digite sua idade: ');
const cidade = prompt('Digite sua cidade: ');


function minhaApresentacao(nome, idade, cidade) {
    console.log(`Olá, meu nome é ${nome}, tenho ${idade} anos e moro em ${cidade}.`);
}

minhaApresentacao(nome, idade, cidade);