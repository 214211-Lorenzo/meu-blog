function modoEscuro() {
    document.body.classList.toggle("dark");
}

function validar() {
    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let msg = document.getElementById("msg").value;

    if (nome == "" || email == "" || msg == "") {
        alert("Preencha todos os campos!");
    } else {
        alert("Mensagem enviada!");
    }
}

function aumentarFonte() {
    document.body.classList.remove("fonte-pequena");
    document.body.classList.add("fonte-grande");
}

function diminuirFonte() {
    document.body.classList.remove("fonte-grande");
    document.body.classList.add("fonte-pequena");
}