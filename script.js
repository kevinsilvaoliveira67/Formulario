const email = document.getElementById('email');
const erromail = document.getElementById('erro-email');

email.addEventListener('input', function() {
    if (!email.validity.valid || !email.value.includes('.')) {
       erromail.textContent = 'E-mail inválido!';
    } else {
        erromail.textContent = '';
    }
});

const telefone = document.getElementById('telefone');
const errotelefone = document.getElementById('erro-telefone');

telefone.addEventListener('input', function() { 
     const numeros = telefone.value.replace(/\D/g, '');
     telefone.value = numeros;
    if (numeros.length !== 11) {
        errotelefone.textContent = 'Telefone inválido!';
    } else {
        errotelefone.textContent = '';
    }
});

const cpf = document.getElementById('cpf');
const errocpf = document.getElementById('erro-cpf');

cpf.addEventListener('input', function() {
    const numeros = cpf.value.replace(/\D/g, '');
    cpf.value = numeros
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    if (numeros.length !== 11) {
        errocpf.textContent = 'CPF inválido!';
    } else {
        errocpf.textContent = '';
    }
});

const datadenascimento = document.getElementById('datadenascimento');
const errodatadenascimento = document.getElementById('erro-datadenascimento');

datadenascimento.addEventListener('input', function() {
   const hoje = new Date();
    const nascimento = new Date(datadenascimento.value);

    if (!datadenascimento.validity.valid || nascimento > hoje) {
        errodatadenascimento.textContent = 'Data de nascimento inválida!'; }
    else {
        errodatadenascimento.textContent = '';
    }
    });