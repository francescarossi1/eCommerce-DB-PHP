<!DOCTYPE html>
<html lang="it">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dettaglio Bundle</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/css/bootstrap.min.css">
</head>
<body>

<header class="d-flex justify-content-between align-items-center p-3 bg-light shadow-sm">
    <h1 class="m-0">ModaInVista</h1>
    <div id="user-section">
        <a href="index.php" class="btn btn-outline-primary">Indietro</a>
    </div>
</header>

<div class="container mt-4">
    <div id="bundle-detail">
        <h2 id="bundle-name"></h2>
        <p id="bundle-description"></p>
        <p><strong>Prezzo bundle: €<span id="bundle-price"></span></strong></p>
        <div id="products-list" class="row">
            <!-- Prodotti del bundle verranno caricati qui -->
        </div>
        <button id="add-to-cart" class="btn btn-success mt-3">Aggiungi al carrello</button>
    </div>
</div>

<!-- Popup di conferma -->
<div id="cart-popup" class="modal fade" tabindex="-1" role="dialog" aria-labelledby="cartPopupLabel" aria-hidden="true">
    <div class="modal-dialog" role="document">
        <div class="modal-content">
            <div class="modal-header">
                <h5 class="modal-title" id="cartPopupLabel">Prodotto aggiunto al carrello</h5>
                <button type="button" class="close" data-dismiss="modal" aria-label="Close">
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <div class="modal-body">
                Il prodotto è stato aggiunto al tuo carrello. Vuoi continuare a fare acquisti?
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" data-dismiss="modal">Chiudi</button>
                <button type="button" class="btn btn-primary">Vai al carrello</button>
            </div>
        </div>
    </div>
</div>

<footer class="text-center py-3 bg-light">
    <p>&copy; 2025 - Tutti i diritti riservati</p>
</footer>

<script src="script2.js"></script>
<script src="https://code.jquery.com/jquery-3.2.1.slim.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/popper.js@1.12.9/dist/umd/popper.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/js/bootstrap.min.js"></script>

</body>
</html>
