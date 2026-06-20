const formLogin = document.getElementById("formLogin");
const usuarioInput = document.getElementById("usuario");
const passwordInput = document.getElementById("password");
const mensaje = document.getElementById("mensaje");

formLogin.addEventListener("submit", function (e) {
  e.preventDefault();

  const usuario = usuarioInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  const usuarioCorrecto = "angela";
  const passwordCorrecta = "12345";

  console.log("Usuario escrito:", usuario);
  console.log("Contraseña escrita:", password);

  if (usuario === "" || password === "") {
    mensaje.textContent = "Por favor, completa todos los campos.";
    mensaje.style.color = "red";
  } else if (usuario === usuarioCorrecto && password === passwordCorrecta) {
    mensaje.textContent = "Inicio de sesión correcto";
    mensaje.style.color = "green";

    setTimeout(function () {
      window.location.href = "agenda.html";
    }, 1000);
  } else {
    mensaje.textContent = "Usuario o contraseña incorrectos.";
    mensaje.style.color = "red";
  }
});