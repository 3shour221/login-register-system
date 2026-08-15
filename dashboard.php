<?php
require_once "config.php";

// Protect this page — bounce anyone who isn't logged in back to login.php
if (empty($_SESSION["user_id"])) {
    header("Location: login.php");
    exit;
}

$userName = $_SESSION["user_name"];
?>
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Dashboard</title>
<link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="card dashboard-card">
    <h1>Welcome, <?= htmlspecialchars($userName) ?> 👋</h1>
    <p class="welcome">You're logged in. This page is only visible to authenticated users — try opening it in a private/incognito window and you'll be redirected to the login page.</p>
    <a href="logout.php" class="logout-link">Log out</a>
  </div>
</body>
</html>
