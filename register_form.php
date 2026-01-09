<?php
$erro = $_GET['erro'] ?? '';
?>
<!DOCTYPE html>
<html lang="pt-br">
<head>
<meta charset="UTF-8">
<title>Criar Conta</title>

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
        padding: 35px;
        width: 90%;
        max-width: 420px;
        border-radius: 18px;
        box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        animation: fadeIn .5s ease-in-out;
        text-align: center;
    }

    h2 {
        margin-bottom: 10px;
        color: #2e2e2e;
        font-size: 26px;
    }

    .erro {
        color: #a00000;
        background: #ffd4d4;
        border: 1px solid #ff6b6b;
        padding: 10px;
        margin-bottom: 15px;
        border-radius: 8px;
        font-size: 15px;
    }

    input {
        width: 100%;
        padding: 12px;
        margin: 8px 0;
        font-size: 16px;
        border: 1px solid #cfcfcf;
        border-radius: 10px;
        outline: none;
        transition: 0.3s;
    }

    input:focus {
        border-color: #4e73df;
        box-shadow: 0 0 8px rgba(78,115,223,0.4);
    }

    button {
        width: 100%;
        padding: 12px;
        border: none;
        background: #1cc88a;
        color: white;
        font-size: 18px;
        border-radius: 10px;
        margin-top: 15px;
        cursor: pointer;
        transition: 0.3s;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    }

    button:hover {
        background: #17a673;
        transform: translateY(-3px);
        box-shadow: 0 7px 18px rgba(0,0,0,0.25);
    }

    a {
        display: inline-block;
        margin-top: 15px;
        color: #4e73df;
        font-weight: bold;
        text-decoration: none;
        transition: 0.2s;
    }

    a:hover {
        text-decoration: underline;
    }

    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
</style>

</head>
<body>

<div class="container">

    <h2>🧪 Criar Conta</h2>

    <?php if ($erro): ?>
        <div class="erro"><?= htmlspecialchars($erro) ?></div>
    <?php endif; ?>

    <form action="register.php" method="POST">
        <input type="text" name="username" placeholder="Nome de Usuário" required>
        <input type="email" name="email" placeholder="Seu Email" required>
        <input type="password" name="password" placeholder="Senha" required>
        <button type="submit">Registrar</button>
    </form>

    <a href="welcome.php">⬅ Voltar</a>

</div>

</body>
</html>
