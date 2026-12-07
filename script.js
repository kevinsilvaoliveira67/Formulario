const email = document.getElementById('email');
const erromail = document.getElementById('erro-email');

email.addEventListener('input', function() {
    if (!email.validity.valid || !email.value.includes('.')) {
       erromail.textContent = 'E-mail inválido!';
    } else {
        erromail.textContent = '';
    }
});