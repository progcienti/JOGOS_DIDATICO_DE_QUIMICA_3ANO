<?php
session_start();
require_once "config.php";

$stmt = $pdo->query("
    SELECT u.username, SUM(s.points) AS total
    FROM scores s 
    JOIN users u ON u.id = s.user_id
    GROUP BY s.user_id
    ORDER BY total DESC
");

$ranking = $stmt->fetchAll(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Ranking Geral</title>

<style>
body {
    font-family: Arial, sans-serif;
    background: linear-gradient(135deg, #6a11cb, #2575fc);
    margin: 0;
    padding: 40px 0;
    text-align: center;
    color: #fff;
}

h1 {
    margin-bottom: 25px;
    text-shadow: 2px 2px 5px #000;
}

table {
    width: 70%;
    margin: auto;
    border-collapse: collapse;
    background: #ffffffdd;
    color: #000;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 0 15px #0005;
}

th {
    background: #2575fc;
    color: white;
    padding: 12px;
    font-size: 18px;
}

td {
    padding: 12px;
    font-size: 17px;
    border-bottom: 1px solid #ccc;
}

/* Destaque dos 3 primeiros */
tr:nth-child(2) td { background: #ffd700aa; font-weight: bold; } /* 1º - ouro */
tr:nth-child(3) td { background: #c0c0c0aa; font-weight: bold; } /* 2º - prata */
tr:nth-child(4) td { background: #cd7f32aa; font-weight: bold; } /* 3º - bronze */

a {
    display: inline-block;
    margin-top: 25px;
    padding: 12px 28px;
    background: #fff;
    color: #2575fc;
    text-decoration: none;
    font-size: 18px;
    border-radius: 8px;
    box-shadow: 0 0 10px #0005;
    transition: 0.3s;
}

a:hover {
    background: #e2e2e2;
}
</style>

</head>
<body>

<h1>🏆 Ranking Geral dos Jogadores</h1>

<table>
    <tr>
        <th>Posição</th>
        <th>Usuário</th>
        <th>Pontos</th>
    </tr>

    <?php foreach ($ranking as $i => $row): ?>
        <tr>
            <td><?= $i + 1 ?></td>
            <td><?= htmlspecialchars($row['username']) ?></td>
            <td><?= $row['total'] ?></td>
        </tr>
    <?php endforeach; ?>
</table>

<a href="jogos/index.php">⬅ Voltar para os jogos</a>

</body>
</html>
