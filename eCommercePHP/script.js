 let allProducts = {};
const urlParams = new URLSearchParams(window.location.search);
const categoryFilter = urlParams.get('category') || 'all';

fetch('prodotti.json')
    .then(response => response.json())
    .then(data => {
        allProducts = data;
        filterCategory(categoryFilter);
    });

function filterCategory(category) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    // Mostra tutte le categorie o quella selezionata
    const categories = category === 'all' ? Object.keys(allProducts) : [category];

    categories.forEach(cat => {
        allProducts[cat].forEach(product => {
            // Ciclo su tutte le immagini per colore
            product.colori.forEach(colore => {
                const imgSrc = product.immagini[colore] || 'placeholder.jpg';

                let productDiv = document.createElement('div');
                productDiv.classList.add('product');
                productDiv.innerHTML = `
                    <img src="${imgSrc}" alt="${product.nome}" class="product-img" data-colore="${colore}">
                    <h3>${product.nome} - ${colore}</h3>
                    <p>${product.descrizione}</p>
                    <p>Prezzo: €${product.prezzo.toFixed(2)}</p>
                `;

                productDiv.onclick = () => {
                    // Salva il prodotto selezionato e il colore
                    localStorage.setItem('selectedProduct', JSON.stringify(product));
                    localStorage.setItem('selectedColor', colore);
                    window.location.href = 'dettagli.php';
                };

                productList.appendChild(productDiv);
            });
        });
    });
}

window.onload = () => filterCategory(categoryFilter);

document.addEventListener('DOMContentLoaded', function() {
    const welcomeUser = document.getElementById('welcome-user');
    const loginBtn = document.getElementById('login-btn');
    const logoutBtn = document.getElementById('logout-btn');
    const registerBtn = document.getElementById('register-btn');

    const loggedUser = localStorage.getItem('loggedUser');

    if (loggedUser) {
        // Mostra il nome dell'utente
        welcomeUser.textContent = `${loggedUser}  `;
        welcomeUser.style.display = 'inline';  // Mostra il nome dell'utente

        // Nascondi il login e registra, mostra il logout
        loginBtn.style.display = 'none';
        registerBtn.style.display = 'none';
        logoutBtn.style.display = 'inline';
    } else {
        // Se non c'è nessun utente loggato, mostra il login
        loginBtn.style.display = 'inline';
        registerBtn.style.display = 'inline';
        logoutBtn.style.display = 'none';
    }

    // Logout
    logoutBtn.addEventListener('click', function() {
        localStorage.removeItem('loggedUser');
        window.location.reload();  // Ricarica la pagina per aggiornare l'interfaccia
    });
});

