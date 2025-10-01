document.addEventListener('DOMContentLoaded', function() {
    const cartContainer = document.getElementById('cart-container');

    // Crea il markup HTML per un singolo prodotto
    function createProductMarkup(product) {
        return `
             <div class="product-item">
                <img src="${product.immagini[product.selectedColor]}" alt="${product.nome}" class="product-image">
                <h3>${product.nome}</h3>
                <p>${product.descrizione}</p>
                <p>Colore: ${product.selectedColor}</p>
                <p>Taglia: ${product.selectedSize}</p>
                <p>Prezzo: €${product.prezzo.toFixed(2)}</p>
            </div>

        `;
    }


    // Crea il markup HTML per un bundle di prodotti
    function createBundleMarkup(bundle) {
        return `
            <div class="bundle-item">
                <h3>${bundle.nome}</h3>
                <p>Prezzo Bundle: <strong>€${bundle.prezzo}</strong></p>
            </div>
        `;
    }

    // Mostra il contenuto del carrello recuperandolo dal localStorage
    function showCart() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            cartContainer.innerHTML = '<p>Il tuo carrello è vuoto.</p>';
        } else {
            cartContainer.innerHTML = cart.map(item => item.prodotti ? createBundleMarkup(item) : createProductMarkup(item)).join('');

            // Crea e aggiunge il pulsante per procedere all'ordine
            const checkoutButton = document.createElement('button');
            checkoutButton.textContent = 'Procedi all\'ordine';
            checkoutButton.className = 'btn btn-primary mt-3';
            checkoutButton.addEventListener('click', proceedToCheckout);
            cartContainer.appendChild(checkoutButton);
        }
    }

    // Gestisce il processo di checkout
    function proceedToCheckout() {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        if (cart.length === 0) {
            alert('Il carrello è vuoto.');
            return;
        }

        let totalPrice = cart.reduce((sum, item) => sum + (item.prezzo), 0);

        // Controlla se esiste un codice sconto salvato
        let discountCode = localStorage.getItem('discountCode');
        if (!discountCode) {
            discountCode = prompt('Hai un codice sconto?');
            if (discountCode) {
                localStorage.setItem('discountCode', discountCode.trim().toUpperCase());
            }
        }

        // Applica lo sconto se il codice inserito è valido
        if (discountCode === 'DISCOUNT30') {
            totalPrice *= 0.70;
        }

        // Salva il riepilogo dell'ordine e reindirizza alla pagina di checkout
        localStorage.setItem('orderSummary', JSON.stringify({ cart, totalPrice }));
        window.location.href = 'checkout.php';
    }

    // Inizializza la visualizzazione del carrello
    showCart();
});
