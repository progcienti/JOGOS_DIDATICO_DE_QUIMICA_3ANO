<?php
session_start();

if (!isset($_SESSION['user_id'])) {
    header("Location: welcome.php?erro=Faça login primeiro");
    exit;
}

$username = $_SESSION['username'];
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<title>Jogos</title>
<style>
    body {
        font-family: Arial, Helvetica, sans-serif;
        background: linear-gradient(135deg, #004aad, #38b6ff);
        height: 100%;
        margin: 0;
        padding: 0;
        color: white;
    }

    .container {
        max-width: 900px;
        margin: 40px auto;
        background: rgba(255, 255, 255, 0.12);
        padding: 40px;
        border-radius: 18px;
        backdrop-filter: blur(8px);
        box-shadow: 0 0 15px rgba(0,0,0,0.3);
    }

    h1, h2 {
        text-align: center;
        margin-top: 0;
    }

    .section {
        margin-bottom: 35px;
        padding: 20px;
        background: rgba(255,255,255,0.15);
        border-radius: 12px;
    }

    .jogo-box {
        background: white;
        color: #004aad;
        padding: 20px;
        border-radius: 12px;
        margin: 15px 0;
        transition: .3s;
        cursor: pointer;
    }

    .jogo-box:hover {
        transform: scale(1.03);
        background: #dceaff;
    }

    .jogo-titulo {
        font-size: 20px;
        font-weight: bold;
        margin-bottom: 6px;
    }

    .logout {
        display: block;
        width: 200px;
        text-align: center;
        margin: 40px auto 0;
        padding: 12px;
        border-radius: 12px;
        background: #ff4a4a;
        color: white;
        text-decoration: none;
        font-weight: bold;
        transition: 0.3s;
    }

    .logout:hover {
        background: #ff7a7a;
        transform: scale(1.05);
    }

    a {
        text-decoration: none;
    }
</style>
</head>
<body>

<div class="container">
    <h1>Bem-vindo, <?= htmlspecialchars($username) ?>!</h1>
    <h2>Jogo Digital de Química – IFAC</h2>

    <!-- SOBRE O PROJETO -->
    <div class="section">
        <h2>Sobre o Projeto</h2>
        <p>
            O Jogo Digital de Química é uma iniciativa educativa desenvolvida no IFAC – Campus Sena Madureira,
            com o objetivo de tornar o aprendizado mais divertido, interativo e acessível.
        </p>
        <p>
            O projeto foi criado pelo coordenador <b>Professor Marcelo Ramon</b> em parceria com os estudantes
            <b>João Augusto</b> e <b>Jordana</b>, unindo programação, educação e criatividade para auxiliar
            estudantes de nível médio no estudo da Química.
        </p>
    </div>

    <!-- SOBRE OS JOGOS -->
    <div class="section">
        <h2>Jogos Disponíveis</h2>

        <!-- JOGO 1 -->
        <a href="JOGO02/index.html">
        <div class="jogo-box">
            <div class="jogo-titulo">🎓 Quiz de Química</div>
            <div>
                Jogo em formato de perguntas e respostas.  
                Você terá um tempo limitado para responder questões de Química básica e avançada.
                <br><br>
                ➤ Testa seus conhecimentos  
                <br>
                ➤ Sistema automático de pontuação  
                <br>
                ➤ Perfeito para estudar de forma rápida
            </div>
        </div>
        </a>

        <!-- JOGO 2 -->
        <a href="JOGO01/index.html">
        <div class="jogo-box">
            <div class="jogo-titulo">🧩 Jogo da Forca – Temas de Química</div>
            <div>
                Uma versão química do clássico jogo da forca!
                <br><br>
                ➤ Descubra a palavra antes que o boneco seja completado  
                <br>
                ➤ Todas as palavras são da área de Química  
                <br>
                ➤ Ajuda a memorizar termos importantes de forma divertida
            </div>
        </div>
        </a>

    </div>

    <a class="logout" href="../logout.php">Sair</a>
</div>

</body>
</html>

