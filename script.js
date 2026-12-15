// cadastro
let formCadastro = document.getElementById("formCadastro");
if (formCadastro) {
  formCadastro.addEventListener("submit", function(e) {
    e.preventDefault();
    let nome = document.getElementById("nome").value;
    let idade = document.getElementById("idade").value;
    let senha = document.getElementById("senha").value;
    let msg = document.getElementById("msg");

    if (nome == "" || idade == "" || senha == "") {
      msg.innerHTML = "Preencha tudo!";
    } else {
     msg.innerHTML = "Ola " + nome + ", seu cadastro foi feito! Entrando...";
setTimeout(function() {
  window.location.href = "bemvinda.html";
}, 1500);
    }
  });
}

// login
let formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", function(e) {
    e.preventDefault();
    let email = document.getElementById("email").value;
    let senha = document.getElementById("senhaLogin").value;
    let msgLogin = document.getElementById("msgLogin");

    if (email == "" || senha == "") {
      msgLogin.innerHTML = "Preencha email e senha!";
    } else {
      msgLogin.innerHTML = "Bem vinda! Entrando...";
    }
  });
}
