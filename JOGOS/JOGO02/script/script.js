/* ===========================
   LISTA DE PERGUNTAS (COLOQUE AS 50 AQUI)
=========================== */

const allQuestions = [
    { question: "Qual é o elemento químico mais leve?", options: ["Oxigênio", "Hidrogênio", "Hélio", "Neônio"], answer: "Hidrogênio" },
    { question: "Qual desses metais é líquido à temperatura ambiente?", options: ["Mercúrio", "Ferro", "Prata", "Ouro"], answer: "Mercúrio" },
    { question: "O que é H2O?", options: ["Ácido sulfúrico", "Água", "Álcool", "Amoníaco"], answer: "Água" },
    { question: "Qual o número atômico do Carbono?", options: ["12", "4", "6", "16"], answer: "6" },
    { question: "Qual gás é essencial para a respiração humana?", options: ["Nitrogênio", "CO₂", "Oxigênio", "Hidrogênio"], answer: "Oxigênio" },

    // 6
    { question: "Quem propôs o primeiro modelo atômico científico?", options: ["Dalton", "Rutherford", "Bohr", "Thomson"], answer: "Dalton" },

    // 7
    { question: "O modelo de Thomson ficou conhecido como:", options: ["Pudim de passas", "Órbita planetária", "Nuvem eletrônica", "Esfera maciça"], answer: "Pudim de passas" },

    // 8
    { question: "Qual partícula possui carga negativa?", options: ["Próton", "Nêutron", "Elétron", "Íon"], answer: "Elétron" },

    // 9
    { question: "O núcleo do átomo é formado por:", options: ["Prótons e elétrons", "Elétrons e nêutrons", "Prótons e nêutrons", "Somente elétrons"], answer: "Prótons e nêutrons" },

    // 10
    { question: "Substância formada por dois ou mais elementos diferentes:", options: ["Mistura", "Elemento", "Composto", "Solução"], answer: "Composto" },

    // 11
    { question: "A menor parte da matéria que mantém propriedades químicas é:", options: ["Átomo", "Molécula", "Íon", "Nêutron"], answer: "Átomo" },

    // 12
    { question: "Qual é o estado físico com maior energia?", options: ["Sólido", "Líquido", "Gasoso", "Plasma"], answer: "Plasma" },

    // 13
    { question: "Qual dessas é uma mudança física?", options: ["Ferrugem", "Combustão", "Dissolver açúcar", "Queima de álcool"], answer: "Dissolver açúcar" },

    // 14
    { question: "Qual é o símbolo químico do sódio?", options: ["S", "So", "Na", "Sd"], answer: "Na" },

    // 15
    { question: "Metais tendem a ___ elétrons.", options: ["Ganhar", "Perder", "Compartilhar", "Criar"], answer: "Perder" },

    // 16
    { question: "A água é um exemplo de:", options: ["Mistura", "Elemento", "Substância pura composta", "Substância simples"], answer: "Substância pura composta" },

    // 17
    { question: "Qual é o número máximo de elétrons na 1ª camada?", options: ["2", "8", "18", "32"], answer: "2" },

    // 18
    { question: "A tabela periódica é organizada por:", options: ["Número de massa", "Número atômico", "Massa molar", "Estado físico"], answer: "Número atômico" },

    // 19
    { question: "O que representa a sigla pH?", options: ["Pressão de Hidrogênio", "Potencial Hidrogeniônico", "Ponto de Hidrocarbono", "Pressão Hidroelétrica"], answer: "Potencial Hidrogeniônico" },

    // 20
    { question: "Qual é o metal mais abundante da crosta terrestre?", options: ["Ferro", "Cálcio", "Alumínio", "Níquel"], answer: "Alumínio" },

    // 21
    { question: "O átomo é eletricamente neutro porque:", options: ["Tem prótons iguais a nêutrons", "Tem elétrons iguais a nêutrons", "Tem prótons iguais a elétrons", "Não possui carga"], answer: "Tem prótons iguais a elétrons" },

    // 22
    { question: "Qual dessas é uma propriedade química?", options: ["Cor", "Densidade", "Inflamabilidade", "Ponto de fusão"], answer: "Inflamabilidade" },

    // 23
    { question: "Mistura homogênea também é chamada de:", options: ["Composto", "Solução", "Elemento", "Suspensão"], answer: "Solução" },

    // 24
    { question: "O gelo derretendo é um exemplo de:", options: ["Fusão", "Solidificação", "Sublimação", "Condensação"], answer: "Fusão" },

    // 25
    { question: "Cloro tem símbolo:", options: ["Cl", "Cr", "Co", "C"], answer: "Cl" },

    // 26
    { question: "Sais são formados por:", options: ["Metal + Metal", "Metal + Ametais", "Base + Ácido", "Água + Gás"], answer: "Base + Ácido" },

    // 27
    { question: "Qual é a unidade de massa atômica?", options: ["mol", "g/mol", "u", "L"], answer: "u" },

    // 28
    { question: "A ligação iônica ocorre entre:", options: ["Metal e metal", "Ametal e ametal", "Metal e ametal", "Nêutrons e elétrons"], answer: "Metal e ametal" },

    // 29
    { question: "O átomo que perde elétrons fica:", options: ["Aniônico", "Catiônico", "Neutro", "Radioativo"], answer: "Catiônico" },

    // 30
    { question: "Qual desses é um gás nobre?", options: ["Cloro", "Argônio", "Oxigênio", "Hidrogênio"], answer: "Argônio" },

    // 31
    { question: "Uma mistura heterogênea possui:", options: ["Fase única", "Duas ou mais fases", "Somente uma substância", "Átomos iguais"], answer: "Duas ou mais fases" },

    // 32
    { question: "Qual é o estado físico das partículas mais próximas?", options: ["Gasoso", "Líquido", "Sólido", "Plasma"], answer: "Sólido" },

    // 33
    { question: "A combustão é uma reação que precisa de:", options: ["Água", "Oxigênio", "Sódio", "Hidrogênio"], answer: "Oxigênio" },

    // 34
    { question: "O símbolo O representa:", options: ["Oxigênio", "Ouro", "Ósmio", "Óxido"], answer: "Oxigênio" },

    // 35
    { question: "Um elétron possui carga:", options: ["+1", "0", "-1", "2"], answer: "-1" },

    // 36
    { question: "O átomo é formado principalmente por:", options: ["Matéria densa", "Vácuo", "Líquidos", "Íons"], answer: "Vácuo" },

    // 37
    { question: "Qual dessas NÃO é uma grandeza química?", options: ["Massa", "Volume", "Comprimento", "Quantidade de matéria"], answer: "Comprimento" },

    // 38
    { question: "A massa atômica é aproximadamente igual a:", options: ["Prótons", "Elétrons", "Prótons + nêutrons", "Nêutrons – prótons"], answer: "Prótons + nêutrons" },

    // 39
    { question: "O criador do modelo atômico planetário foi:", options: ["Bohr", "Thomson", "Rutherford", "Planck"], answer: "Rutherford" },

    // 40
    { question: "A unidade usada para medir volume de líquidos é:", options: ["mol", "litro", "grama", "pascal"], answer: "litro" },

    // 41
    { question: "O átomo que ganha elétrons torna-se:", options: ["Cátion", "Ânion", "Neutro", "Molécula"], answer: "Ânion" },

    // 42
    { question: "Qual desses é um exemplo de molécula diatômica?", options: ["CO₂", "H₂O", "O₂", "NH₃"], answer: "O₂" },

    // 43
    { question: "A densidade é definida como:", options: ["Massa × volume", "Volume ÷ massa", "Massa ÷ volume", "Energia ÷ tempo"], answer: "Massa ÷ volume" },

    // 44
    { question: "Sólidos têm forma:", options: ["Variável", "Fixa", "Depende do recipiente", "Nenhuma"], answer: "Fixa" },

    // 45
    { question: "Mistura de água e sal é:", options: ["Solução", "Suspensão", "Coloide", "Mistura heterogênea"], answer: "Solução" },

    // 46
    { question: "O modelo de Bohr possuía elétrons em:", options: ["Camadas", "Nuvens", "Prótons", "Fendas"], answer: "Camadas" },

    // 47
    { question: "Qual desses é um ácido?", options: ["NaOH", "HCl", "H₂O", "NH₃"], answer: "HCl" },

    // 48
    { question: "A água ferve a:", options: ["0°C", "50°C", "100°C", "150°C"], answer: "100°C" },

    // 49
    { question: "A molécula de água possui geometria:", options: ["Linear", "Angular", "Trigonal", "Tetraédrica"], answer: "Angular" },

    // 50
    { question: "A sublimação ocorre quando o sólido passa para:", options: ["Líquido", "Gás", "Plasma", "Gel"], answer: "Gás" }
];


/* ===========================
     VARIÁVEIS GERAIS
=========================== */

let questions = [];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 180; // 3 MINUTOS

/* Embaralhar array */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/* Seleciona TODAS para usar no jogo */
function prepareQuestions() {
    shuffleArray(allQuestions);
    questions = allQuestions; // usa todas as 50 ou quantas tiverem
}

/* ===========================
          TIMER GERAL
=========================== */

function startGlobalTimer() {
    timeLeft = 180;
    document.getElementById("timer").innerText = `⏳ Tempo restante: ${timeLeft}s`;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").innerText = `⏳ Tempo restante: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            endQuiz();
        }
    }, 1000);
}

/* ===========================
         CARREGAR QUESTÃO
=========================== */

function loadQuestion() {
    if (currentQuestion >= questions.length) {
        endQuiz();
        return;
    }

    document.getElementById("question").innerText = questions[currentQuestion].question;
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").innerText = "";

    questions[currentQuestion].options.forEach(option => {
        let btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(option);
        document.getElementById("options").appendChild(btn);
    });
}

/* ===========================
         SISTEMA DE ACERTO
=========================== */

function checkAnswer(option) {
    let correct = questions[currentQuestion].answer;
    let result = document.getElementById("result");

    if (option === correct) {
        score++;
        result.innerHTML = "✅ CORRETO!";
        result.style.color = "green";
    } else {
        result.innerHTML = `❌ ERRADO! Correto: <b>${correct}</b>`;
        result.style.color = "red";
    }

    document.getElementById("score").innerText = `⭐ Pontuação: ${score}`;

    setTimeout(() => {
        currentQuestion++;
        loadQuestion();
    }, 900);
}

/* ===========================
        FINAL DO QUIZ
=========================== */

function endQuiz() {
    clearInterval(timer);

    document.getElementById("question").innerHTML =
        `🏆 TEMPO ENCERRADO!<br>Você acertou <b>${score}</b> perguntas.`;
    
    document.getElementById("options").innerHTML = "";
    document.getElementById("result").innerHTML = "";
    document.getElementById("restart").style.display = "block";

    salvarPontuacao(score);
}

/* ===========================
       SALVAR NO BANCO
=========================== */

function salvarPontuacao(pontos) {
    const formData = new FormData();
    formData.append("game", "quiz3min");
    formData.append("points", pontos);

    fetch("../../salvar_pontos.php", {
        method: "POST",
        body: formData
    })
    .then(r => r.text())
    .then(txt => console.log("Pontuação salva:", txt))
    .catch(err => console.error("Erro ao salvar:", err));
}

/* ===========================
       REINICIAR
=========================== */

function restartQuiz() {
    score = 0;
    currentQuestion = 0;

    document.getElementById("score").innerText = "⭐ Pontuação: 0";
    document.getElementById("restart").style.display = "none";

    prepareQuestions();
    loadQuestion();
    startGlobalTimer();
}

/* INICIAR O QUIZ AO ABRIR A PÁGINA */
prepareQuestions();
loadQuestion();
startGlobalTimer();

