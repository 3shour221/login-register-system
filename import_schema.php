<?php
// Simple importer: connects to MySQL and runs statements from schema.sql
$DB_HOST = "localhost";
$DB_USER = "root";
$DB_PASS = "";
$schemaFile = __DIR__ . DIRECTORY_SEPARATOR . 'schema.sql';

if (!file_exists($schemaFile)) {
    echo "schema.sql not found\n";
    exit(1);
}

try {
    $pdo = new PDO("mysql:host={$DB_HOST};charset=utf8mb4", $DB_USER, $DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    echo "Database connection failed: " . $e->getMessage() . "\n";
    exit(1);
}

$sql = file_get_contents($schemaFile);
// Split statements on semicolon. This is simplistic but works for basic schema files.
$statements = preg_split('/;\s*\n/', $sql);
$executed = 0;
foreach ($statements as $statement) {
    $statement = trim($statement);
    if ($statement === '') continue;
    try {
        $pdo->exec($statement);
        $executed++;
    } catch (PDOException $e) {
        echo "Failed to execute statement: " . $e->getMessage() . "\n";
        echo "Statement: \n" . $statement . "\n";
        exit(1);
    }
}

echo "Imported {$executed} statements from schema.sql\n";
