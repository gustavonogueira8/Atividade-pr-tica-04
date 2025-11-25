const socket = io();
const img = document.getElementById("escudo");
const teamInput = document.getElementById("team-input");
const submitBtn = document.getElementById("submit-btn");
const feedback = document.getElementById("feedback");
const rankingList = document.getElementById("ranking-list");

let currentBadge = null;
let playerName = null;

function askPlayerName() {
  playerName = prompt("Digite seu nome:") || "Jogador Anônimo";
  socket.emit("set-player-name", playerName);
}

askPlayerName();

socket.on("escudo", (data) => {
  console.log("Escudo recebido:", data);
  currentBadge = data;
  img.src = data.url;
  feedback.textContent = "";
  teamInput.value = "";
  teamInput.focus();
});

function submitAnswer() {
  const answer = teamInput.value.trim();
  if (answer && currentBadge) {
    socket.emit("submit-answer", answer);
    teamInput.value = "";
  }
}

submitBtn.addEventListener("click", submitAnswer);
teamInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    submitAnswer();
  }
});

socket.on("answer-result", (data) => {
  if (data.correct) {
    feedback.textContent = `Correto! +1 ponto. O time era: ${data.correctAnswer}`;
    feedback.className = "correct";
  } else {
    feedback.textContent = `Incorreto. O time era: ${data.correctAnswer}`;
    feedback.className = "incorrect";
  }
});

socket.on("ranking-update", (ranking) => {
  rankingList.innerHTML = "";
  ranking.forEach((player, index) => {
    const li = document.createElement("li");
    li.innerHTML = `${index + 1}. ${player.name} - ${player.score} pontos`;
    if (player.name === playerName) {
      li.className = "current-player";
    }
    rankingList.appendChild(li);
  });
});
