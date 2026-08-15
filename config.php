<?php
// Database connection settings.
// Edit these to match your local MySQL setup (e.g. XAMPP defaults shown below).

$DB_HOST = "localhost";
$DB_NAME = "login_system";
$DB_USER = "root";
$DB_PASS = "";

try {
    $pdo = new PDO(
        "mysql:host={$DB_HOST};dbname={$DB_NAME};charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    // If MySQL isn't available, fall back to a local SQLite DB so the app can run.
    // This keeps the project runnable for development without requiring MySQL.
    $sqliteFile = __DIR__ . DIRECTORY_SEPARATOR . 'data.sqlite';
    try {
        $pdo = new PDO('sqlite:' . $sqliteFile);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);

        // Create users table if it doesn't exist (SQLite syntax)
        $pdo->exec(
            "CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                password_hash TEXT NOT NULL
            )"
        );
    } catch (PDOException $e2) {
        // If both MySQL and SQLite fail, show a generic message.
        die("Database connection failed. Please make sure MySQL is running and schema.sql has been imported.");
    }
}

// Start the session on every page that includes this file.
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
