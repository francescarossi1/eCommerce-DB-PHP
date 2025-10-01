<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login e Registrazione</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <header class="d-flex justify-content-between align-items-center p-3 bg-light shadow-sm">
        <h1>ModaInVista</h1>
        <div>
            <a href="index.php">🏠 Home</a>
        </div>
        
    </header>

    <section>
    <div class="container">
        <h2>Accedi o Registrati</h2>

        <form id="register-form">
            <h3>Registrazione</h3>
            <h4>Registrati per diventare membro di ModaInVista</h4>
            <label for="register-username">Nome utente:</label>
            <input type="text" id="register-username" required>
            <label for="register-password">Password:</label>
            <input type="password" id="register-password" required>
            <button type="submit">Registrati</button>
        </form>
        <button id="logout-button" style="display: none;">Logout</button>

        <div id="user-info"></div>
        <form id="login-form">
            <h3>Login</h3>
            <h4>Effettua prima la registrazione</h4>
            <label for="login-username">Nome utente:</label>
            <input type="text" id="login-username" required>
            <label for="login-password">Password:</label>
            <input type="password" id="login-password" required>
            <button type="submit">Accedi</button>
        </form>

       
    </div>
</section>

<script src="login.js"></script>
</body>
</html>
