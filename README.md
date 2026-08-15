# Login / Register System (PHP + MySQL)

A simple, secure authentication system: register, log in, log out, and a
protected dashboard page.

## Features

- Register with name, email, and password
- Passwords hashed with `password_hash()` (bcrypt) — never stored in plain text
- Login with `password_verify()` against the stored hash
- Session-based authentication (`$_SESSION`)
- Protected dashboard route that redirects logged-out users to `login.php`
- Server-side validation (matching passwords, min length, valid email, duplicate email check)
- All DB queries use PDO **prepared statements** to prevent SQL injection
- All output escaped with `htmlspecialchars()` to prevent XSS

## Tech

- PHP 8+ (PDO for database access)
- MySQL / MariaDB
- No frameworks — plain PHP, to clearly show the fundamentals

## Setup (using XAMPP / MAMP / any local PHP+MySQL stack)

1. Start Apache and MySQL.
2. Import the schema:
   ```
   mysql -u root -p < schema.sql
   ```
   (or open `schema.sql` in phpMyAdmin and run it)
3. Open `config.php` and update `$DB_USER` / `$DB_PASS` if your MySQL setup
   isn't the XAMPP default (`root` / empty password).
4. Copy this folder into your server's web root (e.g. `htdocs/login-register-system`).
5. Visit `http://localhost/login-register-system/register.php` in your browser.

## File overview

| File | Purpose |
|---|---|
| `config.php` | Database connection (PDO) + starts the session |
| `schema.sql` | Creates the database and `users` table |
| `register.php` | Registration form + handles new account creation |
| `login.php` | Login form + verifies credentials |
| `dashboard.php` | Protected page, only reachable when logged in |
| `logout.php` | Destroys the session and redirects to login |
| `style.css` | Shared styling for all pages |

## What this project demonstrates

- Secure password storage and verification
- Session management and route protection
- Defending against SQL injection (prepared statements) and XSS (output escaping)
- Basic server-side form validation

## Possible next steps

- Add "remember me" with secure cookies
- Add email verification on signup
- Add rate limiting on login attempts
