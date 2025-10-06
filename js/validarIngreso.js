export function doLogin() {
  const user = document.getElementById("user").value.trim();
  const pass = document.getElementById("pass").value.trim();

  if (!user || !pass) {
    alert("Ingresa usuario y contraseña");
    return;
  }

  if (pass === "06102025") {
    localStorage.setItem("usuarioActivo", user);
    window.location.href = "juiciosAprendicesFicha.html";
  } else {
    alert("Contraseña incorrecta");
  }
}
