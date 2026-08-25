const form = document.getElementById("loginForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();

  if (!email || !senha) {
    alert("Preencha o e-mail e a senha.");
    return;
  }

  // Por enquanto, apenas simulamos o login.
  // Depois podemos conectar ao banco de dados.
  localStorage.setItem("litmind_usuario", email);

  alert("Login realizado!");
  window.location.href = "home.html";
});

document.getElementById("forgotBtn").addEventListener("click", function() {
  alert("A recuperação de senha será implementada na próxima etapa.");
});
