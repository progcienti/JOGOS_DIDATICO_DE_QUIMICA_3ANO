<?php
$erro = $_GET['erro'] ?? '';
$sucesso = $_GET['sucesso'] ?? '';
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<title>Bem-vindo</title>

<style>
    body {
        margin: 0;
        padding: 0;
        font-family: "Poppins", Arial, sans-serif;
        background: linear-gradient(135deg, #4e73df, #1cc88a);
        display: flex;
        justify-content: center;
        align-items: center;
        min-height: 100vh;
    }

    .container {
        background: white;
        padding: 40px;
        width: 90%;
        max-width: 500px;
        border-radius: 20px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        animation: fadeIn 0.6s ease-in-out;
        text-align: center;
    }

    h1 {
        margin-bottom: 10px;
        font-size: 28px;
        color: #2e2e2e;
    }

    p {
        font-size: 15px;
        color: #333;
        line-height: 1.5;
    }

    .section-title {
        margin-top: 25px;
        font-weight: bold;
        font-size: 18px;
        color: #1c4587;
    }

    .msg {
        padding: 12px;
        border-radius: 6px;
        margin-bottom: 15px;
        font-size: 15px;
    }
    .sucesso {
        background: #d4f8d4;
        color: #0a7d0a;
        border: 1px solid #1fa81f;
    }
    .erro {
        background: #ffd4d4;
        color: #a80000;
        border: 1px solid #d60000;
    }

    a {
        display: block;
        background: #4e73df;
        color: white;
        text-decoration: none;
        padding: 12px;
        border-radius: 10px;
        margin: 15px 0;
        font-size: 18px;
        transition: 0.25s;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    }

    a:hover {
        background: #2e59d9;
        transform: translateY(-3px);
        box-shadow: 0 6px 16px rgba(0,0,0,0.25);
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
</style>

</head>
<body>

<div class="container">

    <h1> Jogo Digitais de Química </h1>

    <?php if ($erro): ?>
        <div class="msg erro"><?= htmlspecialchars($erro) ?></div>
    <?php endif; ?>

    <?php if ($sucesso): ?>
        <div class="msg sucesso"><?= htmlspecialchars($sucesso) ?></div>
    <?php endif; ?>


    <!-- 🧪 Sobre o Jogo -->
    <div class="section-title">📘 Sobre o Jogo</div>
    <p>
        O Jogo Digital de Química foi criado para ajudar estudantes do Ensino Médio
        a aprender os conteúdos de forma divertida e interativa.  
        Ele inclui desafios como quiz, forca química, jogos de tempo e muito mais!
    </p>


    <!-- 👨‍🔬 Criadores -->
    <div class="section-title">👥 Criadores</div>
    <p>
        Este projeto foi desenvolvido no IFAC – Campus Sena Madureira.
        <br><br>
        <strong>Coordenador:</strong> Prof. Dr. Marcelo Ramon  
        <br>
        <strong>Equipe de Desenvolvimento:</strong> João Augusto e Jordana
    </p>


    <!-- Botões -->
    <a href="register_form.php">Criar Conta</a>
    <a href="login_form.php">Entrar</a>

</div>

</body>
</html>
