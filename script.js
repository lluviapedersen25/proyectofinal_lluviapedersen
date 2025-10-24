let loggedIn = false;
let votos = [0, 0];

function addVote(index) {
    if (!loggedIn) {
        alert("Debes iniciar sesión para votar.");
        return;
    }
    votos[index]++;
    actualizarVotos();
}

function actualizarVotos() {
    const botones = document.querySelectorAll(".like-btn");
    botones[0].innerText = `❤️ ${votos[0]} votos`;
    botones[1].innerText = `❤️ ${votos[1]} votos`;

    const resultado = document.getElementById("resultado");
    if (votos[0] > votos[1]) {
        resultado.innerText = "🍞 ¡Chipa va ganando!";
    } else if (votos[1] > votos[0]) {
        resultado.innerText = "🧀 ¡Sopa Paraguaya va ganando!";
    } else {
        resultado.innerText = "🤝 Empate total.";
    }
}

document.getElementById("loginBtn").addEventListener("click", function() {
    loggedIn = !loggedIn;
    this.innerText = loggedIn ? "Logout" : "Login";
    alert(loggedIn ? "Sesión iniciada. ¡Ya puedes votar!" : "Sesión cerrada.");
});

function resetVotes() {
    votos = [0, 0];
    actualizarVotos();
    alert("Votación reiniciada.");
}
