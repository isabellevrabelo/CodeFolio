function botao(event) {
    event.preventDefault();

let usuario = document.getElementById('user').value;
let senha = document.getElementById('password').value;

if (usuario == 'admin' && senha == '123') {
    alert('Sucesso!!!');
    location.href = "home.html";
} else {
    alert('Usuario ou senha incorretos!');
}
}