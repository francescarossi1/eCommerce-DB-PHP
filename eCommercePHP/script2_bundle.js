document.addEventListener("DOMContentLoaded", function () {
    // Carica i dati del bundle dal file JSON
    fetch("bundle.json")
        .then(response => response.json())
        .then(data => {
            const bundleList = document.getElementById("bundle-list");

            // Per ogni bundle, crea un elemento HTML da inserire nella lista
            Object.values(data).forEach(bundle => {
                const bundleDiv = document.createElement("div");
                bundleDiv.classList.add("col-md-6", "mb-4");

                // Costruisci il markup per il bundle
                let bundleHTML = `
                    <div class="card shadow-sm p-3">
                        <h5 class="card-title text-center">${bundle.nome}</h5>
                        <p class="text-center">${bundle.descrizione}</p>
                        <div class="d-flex justify-content-around flex-wrap">
                `;

                // Per ogni prodotto nel bundle, crea il markup per il prodotto
                bundle.prodotti.forEach((product, index) => {
                    const firstColor = product.colori[0];
                    const firstImage = product.immagini[firstColor];

                    bundleHTML += `
                        <div class="text-center m-2 product-container">
                            <img src="${firstImage}" alt="${product.nome}" class="product-image" data-index="0" data-product-index="${index}" style="width: 120px; height: auto; cursor: pointer;">
                            <p>${product.nome}</p>
                            <label>Colore:</label>
                            <select class="color-select form-control mb-2" data-product-index="${index}">
                                ${product.colori.map(color => `<option value="${color}">${color}</option>`).join('')}
                            </select>
                            <label>Taglia:</label>
                            <select class="size-select form-control" data-product-index="${index}">
                                ${product.taglie.map(size => `<option value="${size}">${size}</option>`).join('')}
                            </select>
                        </div>
                    `;
                });

                bundleHTML += `
                        </div>
                        <p class="text-center"><strong>Prezzo: </strong>€${bundle.prezzo_bundle} <del>€${bundle.prezzo_sconto}</del> (${bundle.sconto_percentuale}% di sconto)</p>
                        <button class="add-to-cart btn btn-primary w-100" data-bundle-id="${bundle.id}">Aggiungi al carrello</button>
                    </div>
                `;

                // Aggiungi il bundle al DOM
                bundleDiv.innerHTML = bundleHTML;
                bundleList.appendChild(bundleDiv);

                // Gestisci il cambiamento del colore e dell'immagine del prodotto
                bundleDiv.querySelectorAll(".product-container").forEach(container => {
                    const imgElement = container.querySelector(".product-image");
                    const colorSelect = container.querySelector(".color-select");

                    // Cambia l'immagine quando viene selezionato un nuovo colore
                    colorSelect.addEventListener("change", function () {
                        const selectedColor = colorSelect.value;
                        const productIndex = colorSelect.getAttribute("data-product-index");
                        imgElement.src = bundle.prodotti[productIndex].immagini[selectedColor];
                    });

                    // Cambia il colore cliccando sull'immagine
                    imgElement.addEventListener("click", function () {
                        const productIndex = imgElement.getAttribute("data-product-index");
                        const product = bundle.prodotti[productIndex];
                        let currentIndex = parseInt(imgElement.getAttribute("data-index"));
                        currentIndex = (currentIndex + 1) % product.colori.length;
                        const nextColor = product.colori[currentIndex];

                        imgElement.src = product.immagini[nextColor];
                        imgElement.setAttribute("data-index", currentIndex);
                        colorSelect.value = nextColor;
                    });
                });

                // Aggiungi il bundle al carrello
                bundleDiv.querySelector(".add-to-cart").addEventListener("click", function () {
                    const cart = JSON.parse(localStorage.getItem("cart")) || [];
                    const selectedProducts = [];

                    // Aggiungi i prodotti selezionati dal bundle
                    bundleDiv.querySelectorAll(".product-container").forEach(container => {
                        const productIndex = container.querySelector(".color-select").getAttribute("data-product-index");
                        const product = bundle.prodotti[productIndex];

                        const selectedColor = container.querySelector(".color-select").value;
                        const selectedSize = container.querySelector(".size-select").value;

                        selectedProducts.push({
                            nome: product.nome,
                            colore: selectedColor,
                            taglia: selectedSize,
                            prezzo: product.prezzo,
                            immagini: product.immagini
                        });
                    });

                    // Aggiungi il bundle con i prodotti selezionati al carrello
                    cart.push({
                        id: bundle.id,
                        nome: bundle.nome,
                        prodotti: selectedProducts,
                        prezzo: bundle.prezzo_bundle
                    });

                    // Salva il carrello nel localStorage
                    localStorage.setItem("cart", JSON.stringify(cart));

                    alert(`Il bundle "${bundle.nome}" è stato aggiunto al carrello!`);
                });
            });
        })
        .catch(error => console.error("Errore nel caricamento dei bundle:", error));
});
