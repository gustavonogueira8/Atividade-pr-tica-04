const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const escudos = JSON.parse(fs.readFileSync("data/escudos.json"));

app.use(express.static("public"));

const players = new Map();
let currentBadge = null;

function normalizeString(str) {
    return str
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function validateAnswer(userAnswer, badge) {
    const normalizedAnswer = normalizeString(userAnswer);
    const normalizedName = normalizeString(badge.nome);

    if (normalizedAnswer === normalizedName) {
        return true;
    }

    for (const alternative of badge.alternativas) {
        if (normalizedAnswer === normalizeString(alternative)) {
            return true;
        }
    }

    return false;
}

function getRanking() {
    return Array.from(players.values())
        .sort((a, b) => b.score - a.score)
        .map(player => ({ name: player.name, score: player.score }));
}

function sendNewBadge() {
    currentBadge = escudos[Math.floor(Math.random() * escudos.length)];
    io.emit("escudo", currentBadge);
    console.log(`Novo escudo enviado: ${currentBadge.nome}`);
}

setTimeout(sendNewBadge, 1000);

setInterval(sendNewBadge, 10000);

io.on("connection", (socket) => {
    console.log("Novo cliente conectado!");

    if (currentBadge) {
        socket.emit("escudo", currentBadge);
    }

    socket.emit("ranking-update", getRanking());

    socket.on("set-player-name", (name) => {
        players.set(socket.id, { name, score: 0 });
        console.log(`Jogador conectado: ${name}`);
        io.emit("ranking-update", getRanking());
    });

    socket.on("submit-answer", (answer) => {
        const player = players.get(socket.id);

        if (!player || !currentBadge) {
            return;
        }

        const isCorrect = validateAnswer(answer, currentBadge);

        if (isCorrect) {
            player.score += 1;
            console.log(`${player.name} acertou! Score: ${player.score}`);
        }

        socket.emit("answer-result", {
            correct: isCorrect,
            correctAnswer: currentBadge.nome
        });

        io.emit("ranking-update", getRanking());
    });

    socket.on("disconnect", () => {
        const player = players.get(socket.id);
        if (player) {
            console.log(`Jogador desconectado: ${player.name}`);
            players.delete(socket.id);
            io.emit("ranking-update", getRanking());
        }
    });
});

server.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000");
});
