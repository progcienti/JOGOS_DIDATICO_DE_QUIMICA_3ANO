<?php
session_start();
require_once 'config.php';

if (!isset($_POST['username'], $_POST['email'], $_POST['password'])) {
    header("Location: register_form.php?erro=Preencha todos os campos");
    exit;
}

$username = trim($_POST['username']);
$email = strtolower(trim($_POST['email']));
$password = trim($_POST['password']);

if ($username === '' || $email === '' || $password === '') {
    header("Location: register_form.php?erro=Campos vazios");
    exit;
}

$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    header("Location: register_form.php?erro=Email já cadastrado");
    exit;
}

$hash = password_hash($password, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)");
$stmt->execute([$username, $email, $hash]);

header("Location: welcome.php?sucesso=Usuário cadastrado com sucesso!");
exit;
