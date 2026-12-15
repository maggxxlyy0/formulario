// --- PARTE 1: CADASTRO ---
const formCadastro = document.getElementById("meuForm");
if (formCadastro) {
  formCadastro.addEventListener("submit", function(event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
    const idade = document.getElementById("idade").value;
    const senha = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    if (nome === "" || idade === "" || senha === "") {
      mensagem.textContent = "Por favor, preencha todos os campos!";
      mensagem.style.color = "red";
      return;
    }
    mensagem.textContent = `Olá, ${nome}! Você tem ${idade} anos e seu cadastro foi feito!`;
    mensagem.style.color = "#5b3a8e";
    formCadastro.reset();
  });
}

// --- PARTE 2: LOGIN ---
const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", function(event) {
    event.preventDefault();
    const email = document.getElementById("emailLogin").value;
    const senha = document.getElementById("senhaLogin").value;
    const msg = document.getElementById("mensagemLogin");

    if (email === "" || senha === "") {
      msg.textContent = "Preencha e-mail e senha!";
      msg.style.color = "red";
      return;
    }
    msg.textContent = `Bem-vinda! Entrando com ${email}...`;
    msg.style.color = "#5b
