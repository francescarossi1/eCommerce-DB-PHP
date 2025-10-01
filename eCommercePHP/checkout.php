<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Checkout</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <header class="d-flex justify-content-between align-items-center p-3 bg-light shadow-sm">
        <h1 class="m-0">ModaInVista</h1>
        
        <div id="user-section">
            <span id="welcome-user" style="display: none;"></span>
            <a href="login.php" id="login-btn" class="btn btn-outline-primary mr-2">Login</a>
            <a href="login.php" id="register-btn" class="btn btn-primary">Registrati</a>
            <button id="logout-btn" class="btn btn-danger" style="display: none;">Logout</button>
        </div>
    </header>
<main>
    <section>
    <div class="prodotto">
    <h1>Riepilogo Ordine</h1>
    <div id="order-summary"></div>
    <p id="total-price"></p>
    <button id="confirm-order" class="btn btn-success">Conferma Ordine</button>
    </div>
    <a href="carrello_lista.php">Torna al Carrello</a>
    <a href="prodotti.php">Continua gli acquisti</a>
</section>

    </main>
    <script src="script.js"></script>
    <script src="checkout.js"></script>
</body>
</html>

