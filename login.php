<?php
session_start();
require_once 'config.php';

if (!isset($_POST['email'], $_POST['password'])) {
    header("Location: login_form.php?erro=Preencha todos os campos");
    exit;
}

$email = strtolower(trim($_POST['email']));
$password = trim($_POST['password']);

$stmt = $pdo->prepare("SELECT id, username, password_hash FROM users WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    header("Location: login_form.php?erro=Email ou senha incorretos");
    exit;
}

$_SESSION['user_id'] = (int)$user['id'];
$_SESSION['username'] = $user['username'];

header("Location: jogos/index.php");
exit;
