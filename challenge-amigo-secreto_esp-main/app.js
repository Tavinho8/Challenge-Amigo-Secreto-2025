// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

const nombreInput = document.getElementById("amigo");

function agregarAmigo() {
  const nombre = nombreInput.value.trim();
  if (nombre === "") {
    alert("Por favor, inserte un nombre.");
    return;
  }
  if (amigos.includes(nombre)) {
    alert("Ese nombre ya fue agregado.");
    return;
  }

  amigos.push(nombre);
  actualizarLista();
  nombreInput.value = "";
}

function actualizarLista() {
  const lista = document.getElementById("listaAmigos");
  lista.innerHTML = amigos.map((nombre) => `<li>${nombre}</li>`).join("");
}

function sortearAmigo() {
  if (amigos.length > 1) {
    const indice = Math.floor(Math.random() * amigos.length);
    document.getElementById(
      "resultado"
    ).textContent = `El amigo secreto sorteado es: ${amigos[indice]}`;
  } else {
    alert("No hay nombres para sortear");
  }
}
