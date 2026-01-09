<?php
session_start();
require_once "config.php";

if (!isset($_SESSION['user_id'])) {
    exit("Usuário não logado");
}

$game = $_POST['game'] ?? '';
$points = intval($_POST['points'] ?? 0);
$user = $_SESSION['user_id'];

$stmt = $pdo->prepare("INSERT INTO scores (user_id, game, points) VALUES (?, ?, ?)");
$stmt->execute([$user, $game, $points]);

echo "OK";
