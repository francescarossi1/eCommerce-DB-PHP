<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Carrello e Lista dei Desideri</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/css/bootstrap.min.css">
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
        
        <div class="container py-5">
            <section class="promo-box text-center p-4 bg-warning rounded">
                <h1>30% DI SCONTO</h1>
                <h2>Risparmia con i nostri Coupon!</h2>
                <p>Utilizza i tuoi codici sconto e approfitta delle offerte esclusive.</p>
            </section>

            <section class="carrello">
                <h2 class="title">Carrello 🛒</h2>
                <div id="cart-container" class="item-container"></div>
            </section>
        </div>
    </main>

    <footer>
        <div class="container text-center py-3">
            <p>&copy; 2025 - Tutti i diritti riservati</p>
        </div>
    </footer>
    <script src="script.js"></script>
    <script src="carrello_lista.js"></script>
</body>
</html>
