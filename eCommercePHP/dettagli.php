<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dettagli Prodotto</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/css/bootstrap.min.css">
</head>
<body>
    
    <header class="d-flex justify-content-between align-items-center p-3 bg-light shadow-sm">
        <h1 class="m-0">ModaInVista</h1>
        <div>   
            <a href="carrello_lista.php">🛒 Carrello</a>
        
        </div>
        <div id="user-section">
            <span id="welcome-user" style="display: none;"></span>
            <a href="login.php" id="login-btn" class="btn btn-outline-primary mr-2">Login</a>
            <a href="login.php" id="register-btn" class="btn btn-primary">Registrati</a>
            <button id="logout-btn" class="btn btn-danger" style="display: none;">Logout</button>
        </div>
    </header>
    <main>
        <div class="details">
            <h1 id="product-name"></h1>
            <img id="product-image" src="" alt="">
            <p id="product-description"></p>
            <p id="product-price"></p>
            <label for="color-select">Colore:</label>
            <select id="color-select"></select>
            <br>
            <label for="size-select">Taglia:</label>
            <select id="size-select"></select>
            <br>
            <button onclick="goBack()">Torna indietro</button>
            <br><br>
            <button id="add-to-wishlist">Aggiungi alla lista dei desideri</button>
            <button id="add-to-cart">Aggiungi al carrello</button>
        </div>
    </main>
    <footer>
        <p>&copy; 2025 - Tutti i diritti riservati</p>
    </footer>
    <script src="script.js"></script>
    <script src="dettagli.js"></script>
</body>
</html>
