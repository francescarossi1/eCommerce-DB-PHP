// Recupera il prodotto selezionato e il colore selezionato dal localStorage
const product = JSON.parse(localStorage.getItem('selectedProduct'));
const selectedColor = localStorage.getItem('selectedColor');

// Se il prodotto è stato selezionato correttamente
if (product) {
    // Popola le informazioni sul prodotto nella pagina
    document.getElementById('product-name').textContent = product.nome;  // Nome del prodotto
    document.getElementById('product-description').textContent = product.descrizione;  // Descrizione del prodotto
    document.getElementById('product-price').textContent = `Prezzo: €${product.prezzo.toFixed(2)}`;  // Prezzo del prodotto

    // Riferimenti agli elementi DOM per le selezioni di colore, taglia e immagine
    const colorSelect = document.getElementById('color-select');
    const sizeSelect = document.getElementById('size-select');
    const productImage = document.getElementById('product-image');

    // Popola il menu a discesa delle opzioni di colore
    product.colori.forEach(color => {
        let option = document.createElement('option');  // Crea una nuova opzione per il colore
        option.value = color;
        option.textContent = color;
        colorSelect.appendChild(option);  // Aggiunge l'opzione alla lista
    });

    // Popola il menu a discesa delle opzioni di taglia
    product.taglie.forEach(size => {
        let option = document.createElement('option');  // Crea una nuova opzione per la taglia
        option.value = size;
        option.textContent = size;
        sizeSelect.appendChild(option);  // Aggiunge l'opzione alla lista
    });

    // Imposta l'immagine del prodotto in base al colore selezionato
    const initialColor = selectedColor || product.colori[0];  // Imposta il colore iniziale (selezionato o il primo colore disponibile)
    productImage.src = product.immagini[initialColor] || 'placeholder.jpg';  // Mostra l'immagine del colore selezionato
    colorSelect.value = initialColor;  // Seleziona il colore nel menu a discesa

    // Cambia l'immagine del prodotto quando l'utente cambia il colore
    colorSelect.addEventListener('change', () => {
        const selectedColor = colorSelect.value;  // Recupera il colore selezionato
        productImage.src = product.immagini[selectedColor] || 'placeholder.jpg';  // Cambia l'immagine del prodotto
    });

    // Cambia il colore selezionato cliccando sull'immagine
    productImage.addEventListener('click', () => {
        const currentColor = colorSelect.value;  // Ottiene il colore attualmente selezionato
        const colorIndex = product.colori.indexOf(currentColor);  // Trova l'indice del colore attuale
        const nextColor = product.colori[(colorIndex + 1) % product.colori.length];  // Trova il prossimo colore (ciclo circolare)
        colorSelect.value = nextColor;  // Imposta il prossimo colore nel menu a discesa
        productImage.src = product.immagini[nextColor] || 'placeholder.jpg';  // Mostra l'immagine del nuovo colore
    });

    // Aggiungi il prodotto alla lista dei desideri
    document.getElementById('add-to-wishlist').addEventListener('click', () => {
        let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];  // Recupera la lista dei desideri dal localStorage (se esiste)
        const selectedSize = sizeSelect.value;  // Ottiene la taglia selezionata
        const wishlistItem = { ...product, selectedColor, selectedSize };  // Crea un oggetto per l'articolo con il colore e la taglia selezionata
        wishlist.push(wishlistItem);  // Aggiunge l'articolo alla lista dei desideri
        localStorage.setItem('wishlist', JSON.stringify(wishlist));  // Salva la lista aggiornata nel localStorage
        alert('Prodotto aggiunto alla lista dei desideri!');  // Mostra un messaggio di conferma
    });

    // Aggiungi il prodotto al carrello
    document.getElementById('add-to-cart').addEventListener('click', () => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];  // Recupera il carrello dal localStorage (se esiste)
        const selectedSize = sizeSelect.value;  // Ottiene la taglia selezionata
        const cartItem = { ...product, selectedColor, selectedSize };  // Crea un oggetto per l'articolo con il colore e la taglia selezionata
        cart.push(cartItem);  // Aggiunge l'articolo al carrello
        localStorage.setItem('cart', JSON.stringify(cart));  // Salva il carrello aggiornato nel localStorage
        alert('Prodotto aggiunto al carrello!');  // Mostra un messaggio di conferma
    });
}

// Funzione per tornare alla pagina precedente nel browser
function goBack() {
    window.history.back();  // Torna alla pagina precedente
}
