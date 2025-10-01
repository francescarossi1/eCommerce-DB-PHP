document.addEventListener('DOMContentLoaded', function() {
    // Riferimenti agli elementi del DOM per il riepilogo dell'ordine
    const orderSummaryContainer = document.getElementById('order-summary');
    const totalPriceElement = document.getElementById('total-price');
    const confirmOrderButton = document.getElementById('confirm-order');

    // Recupero del carrello e nome utente dal localStorage
    const cart = JSON.parse(localStorage.getItem('cart')) || [];  // Se il carrello non esiste, inizializza come array vuoto
    const username = localStorage.getItem('username') || 'Utente';  // Se il nome utente non esiste, usa 'Utente' come predefinito
    let totalPrice = 0;  // Inizializzazione del totale del prezzo

    // Funzione per generare il markup per ogni prodotto singolo
    function createProductMarkup(product) {
        return `
            <div class="product-item">
                <img src="${product.immagini[product.selectedColor]}" alt="${product.nome}" class="product-image">
                <h3>${product.nome}</h3>
                <p>Colore: ${product.colore}</p>
                <p>Taglia: ${product.taglia}</p>
                <p>Prezzo: €${product.prezzo.toFixed(2)}</p>
            </div>
        `;
    }

    // Funzione per generare il markup per un bundle di prodotti
    function createBundleMarkup(bundle) {
        let productImages = '';
        // Genera il markup per ciascun prodotto nel bundle
        bundle.prodotti.forEach(product => {
            productImages += `<img src="${product.immagini[product.colore]}" class="card-img-top" alt="${product.nome} - ${product.colore}">`;
        });
        return `
            <div class="bundle-item">
                ${productImages}
                <h3>${bundle.nome}</h3>
                <p><strong>Prezzo Bundle: €${bundle.prezzo}</strong></p>
            </div>
        `;
    }

    // Se il carrello è vuoto, mostra un messaggio appropriato
    if (cart.length === 0) {
        orderSummaryContainer.innerHTML = '<p>Il carrello è vuoto.</p>';
        totalPriceElement.textContent = '';  // Nasconde il totale
    } else {
        // Altrimenti, crea il markup per ciascun articolo nel carrello
        orderSummaryContainer.innerHTML = cart.map(item => {
            if (item.prodotti) {
                totalPrice += item.prezzo; // Usa 'prezzo' per i bundle
                return createBundleMarkup(item);  // Crea il markup del bundle
            } else {
                totalPrice += item.prezzo;  // Aggiungi il prezzo del prodotto
                return createProductMarkup(item);  // Crea il markup del prodotto singolo
            }
        }).join('');  // Unisce tutte le righe di markup

        // Recupera il codice sconto dal localStorage (se presente)
        let discountCode = localStorage.getItem('discountCode') || '';
        console.log(`Codice sconto recuperato: ${discountCode}`);

        // Se il codice sconto è valido, applica uno sconto del 30%
        if (discountCode.trim().toUpperCase() === 'DISCOUNT30') {
            totalPrice *= 0.70;  // Applica lo sconto del 30%
            console.log('Sconto applicato!');
            totalPriceElement.textContent = `Totale (sconto applicato): €${totalPrice.toFixed(2)}`;
        } else {
            console.log('Nessuno sconto applicato.');
            totalPriceElement.textContent = `Totale: €${totalPrice.toFixed(2)}`;
        }
    }

    // Gestisce la conferma dell'ordine
    confirmOrderButton.addEventListener('click', function() {
        const loggedUser = localStorage.getItem('loggedUser');

        // Se l'utente non è loggato, richiede il login
        if (!loggedUser) {
            alert('Devi effettuare il login per completare l\'acquisto!');
            window.location.href = 'login.php';  // Redirige alla pagina di login
            return;
        }

        // Conferma l'ordine e svuota il carrello
        alert(`Grazie per il tuo acquisto, ${loggedUser}! Il tuo ordine di €${totalPrice.toFixed(2)} è stato confermato.`);
        localStorage.removeItem('cart');  // Rimuove il carrello dal localStorage
        localStorage.removeItem('discountCode');  // Rimuove il codice sconto
        window.location.href = 'index.php';  // Redirige alla homepage
    });

});
