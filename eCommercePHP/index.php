<?php
@include_once 'update_databaseJSON.php'
?>


<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ModaInVista - Homepage</title>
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
    </header>

    <main class="flex-grow-1 p-4">
        <section class="content text-center">
            <h2>I nostri prodotti</h2>
            <br>
            <p>ModaInVista è il tuo punto di riferimento per abbigliamento di tendenza e qualità. Offriamo una selezione di capi per ogni occasione, dal look casual al più elegante. Esplora la nostra collezione e trova il tuo outfit perfetto!</p>
            
        <a href="prodotti.php" class="btn-shop">Scopri la collezione</a>
        </section>
        

        <div id="carouselExampleControls" class="carousel slide my-4" data-ride="carousel" data-interval="3000">
            <div class="carousel-inner text-center">
                <div class="carousel-item active">
                    <img onclick="location.href='prodotti.html'" class="d-block mx-auto rounded shadow-lg" src="img/cintura1.jpg" alt="Cintura" style="width: 60%; object-fit: cover;">
                </div>
                <div class="carousel-item">
                    <img onclick="location.href='prodotti.html'" class="d-block mx-auto rounded shadow-lg" src="img/borsa1.jpg" alt="Borsa" style="width: 60%; object-fit: cover;">
                </div>
                <div class="carousel-item">
                    <img onclick="location.href='prodotti.html'"class="d-block mx-auto rounded shadow-lg" src="img/jeans3.jpg" alt="Jeans" style="width: 60%; object-fit: cover;">
                </div>
            </div>
            <a class="carousel-control-prev" href="#carouselExampleControls" role="button" data-slide="prev">
                <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                <span class="sr-only">Precedente</span>
            </a>
            <a class="carousel-control-next" href="#carouselExampleControls" role="button" data-slide="next">
                <span class="carousel-control-next-icon" aria-hidden="true"></span>
                <span class="sr-only">Successivo</span>
            </a>
        </div>


        <section class="promo-box text-center p-4 bg-warning rounded">
            <h2>Risparmia con i nostri Coupon!</h2>
            <p>Utilizza i tuoi codici sconto e approfitta delle offerte esclusive.</p>
        </section>

        <section class="info mt-5">
            <h2>📍 Dove ci troviamo</h2>
            <p><strong>Indirizzo:</strong> Via De Gasperi 123, 45100 Rovigo, Italia</p>
            <p><strong>Orari di apertura:</strong> Lun-Ven 9:00 - 19:00 | Sab 9:00 - 13:00 | Dom chiuso</p>
            <p><strong>Telefono:</strong> +39 0425 123456</p>
            <p><strong>Email:</strong> modainvista@info.it</p>
        </section>
    </main>

    <footer class="text-center py-3 bg-light">
        <p>&copy; 2025 - Tutti i diritti riservati</p>
    </footer>

    <script src="script.js"></script>
    <script src="https://code.jquery.com/jquery-3.2.1.slim.min.js" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/popper.js@1.12.9/dist/umd/popper.min.js" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/js/bootstrap.min.js" crossorigin="anonymous"></script>
</body>
</html>


