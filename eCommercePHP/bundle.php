<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Catalogo Prodotti</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/css/bootstrap.min.css" integrity="sha384-Gn5384xqQ1aoWXA+058RXPxPg6fy4IWvTNh0E263XmFcJlSAwiGgFAW/dAiS6JXm" crossorigin="anonymous">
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
        <div>   
            <a href="carrello_lista.php">🛒 Carrello</a>
        
        </div>
    </header>

    <br>
    <section>
        <br>
        <br>
        <button class="btn btn-primary w-100 mb-2 shadow-sm" onclick="location.href='index.php'">🏠 Home</button>
        <button class="btn btn-outline-secondary w-100 shadow-sm" onclick="location.href='prodotti.php'">🔄 Tutti</button>
    </section>


    <div class="container-fluid">
        <div class="row">
            <main class="col-md-12 px-4">
                <div class="row" id="bundle-list">
                    <!-- I bundle verranno caricati qui -->
                </div>
            </main>
        </div>
    </div>

<footer class="text-center py-3 bg-light">
    <p>&copy; 2025 - Tutti i diritti riservati</p>
</footer>
<script src="script.js"></script>
<script src="script2_bundle.js"></script>
<script src="https://code.jquery.com/jquery-3.2.1.slim.min.js" integrity="sha384-KJ3o2DKtIkvYIK3UENzmM7KCkRr/rE9/Qpg6aAZGJwFDMVNA/GpGFF93hXpG5KkN" crossorigin="anonymous"></script>
<script src="https://cdn.jsdelivr.net/npm/popper.js@1.12.9/dist/umd/popper.min.js" integrity="sha384-ApNbgh9B+Y1QKtv3Rn7W3mgPxhU9K/ScQsAP7hUibX39j7fakFPskvXusvfa0b4Q" crossorigin="anonymous"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/js/bootstrap.min.js" integrity="sha384-JZR6Spejh4U02d8jOt6vLEHfe/JQGiRRSQQxSfFWpi1MquVdAyjUar5+76PVCmYl" crossorigin="anonymous"></script>

</body>
</html>
