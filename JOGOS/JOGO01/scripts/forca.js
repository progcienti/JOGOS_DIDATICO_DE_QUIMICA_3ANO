const words = ["hidrogenio", "oxigenio", "boro", "aluminio", "bronze", "cobre", "ferro", "tungstenio", "prata", "selenio", "litio", "platina", "sodio", "fosforo"];

let selectedWord = "";
let guessedLetters = [];
let wrongLetters = [];
let maxAttempts = 6;    
let attemptsLeft;
let score = 0; // NOVO: PONTUAÇÃO DO JOGADOR

function initializeGame() {
    if (words.length === 0) {
        alert("Você completou todas as palavras! Reiniciando lista...");
        words.push("hidrogenio","oxigenio","boro","aluminio","bronze","cobre","ferro","tungstenio","prata","selenio");
    }

    selectedWord = words.splice(Math.floor(Math.random() * words.length), 1)[0];
    guessedLetters = Array(selectedWord.length).fill("_");
    wrongLetters = [];
    attemptsLeft = maxAttempts;

    updateDisplay();
    document.getElementById("message").innerText = "";
    document.getElementById("nextQuestionButton").style.display = "none";
}

function updateDisplay() {
    document.getElementById("wordDisplay").innerText = guessedLetters.join(" ");
    document.getElementById("wrongLetters").innerText = `Erros: ${wrongLetters.join(", ")}`;
    document.getElementById("tentativasRestantes").innerText = `Tentativas Restantes: ${attemptsLeft}`;
    document.getElementById("pontuacao").innerText = `Pontuação: ${score}`; // MOSTRAR PONTOS
}

function makeGuess() {
    const input = document.getElementById("guessInput").value.toLowerCase();
    document.getElementById("guessInput").value = "";

    if (input === "" || input.length > 1 || !/^[a-záéíóúãõç]$/.test(input)) {
        alert("Digite apenas uma letra válida.");
        return;
    }

    if (guessedLetters.includes(input) || wrongLetters.includes(input)) {
        alert("Você já tentou essa letra.");
        return;
    }

    if (selectedWord.includes(input)) {
        let letraAcertada = false;

        for (let i = 0; i < selectedWord.length; i++) {
            if (selectedWord[i] === input) {
                guessedLetters[i] = input;
                letraAcertada = true;
            }
        }

        if (letraAcertada) {
            score += 1; // +1 ponto por letra certa
        }

        checkWin();
    } else {
        wrongLetters.push(input);
        attemptsLeft--;

        if (attemptsLeft === 0) {
            document.getElementById("message").innerText = `Você perdeu! A palavra era "${selectedWord}".`;

            salvarPontuacaoForca(score); // salva pontuação acumulada
            document.getElementById("nextQuestionButton").style.display = "block";
        }
    }

    updateDisplay();
}

function checkWin() {
    if (guessedLetters.join("") === selectedWord) {
        document.getElementById("message").innerText = "Parabéns! Você venceu!";

        score += 5; // venceu = bônus
        salvarPontuacaoForca(score);

        document.getElementById("nextQuestionButton").style.display = "block";
        updateDisplay();
    }
}

function nextQuestion() {
    initializeGame();
}

function handleKeyPress(event) {
    if (event.key === "Enter") {
        makeGuess();
    }
}

/* ---------- SALVAR PONTUAÇÃO NO BANCO ---------- */
function salvarPontuacaoForca(pontos) {
    const formData = new FormData();
    formData.append("game", "forca");
    formData.append("points", pontos);

    fetch("../../salvar_pontos.php", {
        method: "POST",
        body: formData
    })
    .then(r => r.text())
    .then(txt => console.log("Pontuação salva:", txt))
    .catch(err => console.error("Erro ao salvar pontuação:", err));
}

initializeGame();
