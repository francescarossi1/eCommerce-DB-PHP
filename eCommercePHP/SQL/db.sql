-- Creazione del database
CREATE DATABASE IF NOT EXISTS negozio_abbigliamento;
USE negozio_abbigliamento;

-- Tabella prodotti base
CREATE TABLE prodotti (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100),
    descrizione TEXT,
    prezzo DECIMAL(10,2),
    categoria ENUM('tshirt', 'pantaloni', 'cappotti', 'accessori')
);

-- Tabella colori per ogni prodotto
CREATE TABLE colori (
    id INT AUTO_INCREMENT PRIMARY KEY,
    prodotto_id INT,
    colore VARCHAR(50),
    FOREIGN KEY (prodotto_id) REFERENCES prodotti(id)
);

-- Taglie per ogni prodotto
CREATE TABLE taglie (
    id INT AUTO_INCREMENT PRIMARY KEY,
    prodotto_id INT,
    taglia VARCHAR(10),
    FOREIGN KEY (prodotto_id) REFERENCES prodotti(id)
);

-- Immagini per ogni variante colore
CREATE TABLE immagini (
    id INT AUTO_INCREMENT PRIMARY KEY,
    prodotto_id INT,
    colore VARCHAR(50),
    url VARCHAR(255),
    FOREIGN KEY (prodotto_id) REFERENCES prodotti(id)
);

-- Inserimento dati

-- T-SHIRT
INSERT INTO prodotti (nome, descrizione, prezzo, categoria) VALUES
('T-shirt Beige', 'T-shirt in cotone 100%, disponibile in varie taglie.', 19.99, 'tshirt'),
('T-shirt Blu', 'T-shirt in cotone 100%, disponibile in varie taglie.', 19.99, 'tshirt'),
('T-shirt Blu', 'T-shirt in cotone 100%, disponibile in varie taglie.', 19.99, 'tshirt');

-- Colori e taglie T-SHIRT
-- ID 1: T-shirt Beige
INSERT INTO colori (prodotto_id, colore) VALUES (1, 'Beige'), (1, 'Grigia');
INSERT INTO taglie (prodotto_id, taglia) VALUES (1, 'S'), (1, 'M'), (1, 'L'), (1, 'XL');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(1, 'Beige', 'img/maglia1_beige.jpg'),
(1, 'Grigia', 'img/maglia1_grigia.jpg');

-- ID 2: T-shirt Blu (prima variante)
INSERT INTO colori (prodotto_id, colore) VALUES (2, 'Blu'), (2, 'Rossa');
INSERT INTO taglie (prodotto_id, taglia) VALUES (2, 'M'), (2, 'L'), (2, 'XL');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(2, 'Blu', 'img/maglia2_blu.jpg'),
(2, 'Rossa', 'img/maglia2_rossa.jpg');

-- ID 3: T-shirt Blu (seconda variante)
INSERT INTO colori (prodotto_id, colore) VALUES 
(3, 'Blu'), (3, 'Azzurra'), (3, 'Bianca'), (3, 'Marrone'), (3, 'Petrolio');
INSERT INTO taglie (prodotto_id, taglia) VALUES (3, 'M'), (3, 'L'), (3, 'XL');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(3, 'Blu', 'img/maglia2_blu.jpg'),
(3, 'Azzurra', 'img/maglia3_azzurra.jpg'),
(3, 'Bianca', 'img/maglia3_bianca.jpg'),
(3, 'Marrone', 'img/maglia3_marrone.jpg'),
(3, 'Petrolio', 'img/maglia3_petrolio.jpg');

-- PANTALONI
INSERT INTO prodotti (nome, descrizione, prezzo, categoria) VALUES
('Jeans Grigio', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'pantaloni'),
('Jeans Azzurro', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'pantaloni'),
('Pantalone Elegante', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'pantaloni'),
('Pantalone', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'pantaloni');

-- Jeans Grigio (ID 4)
INSERT INTO colori (prodotto_id, colore) VALUES (4, 'Grigio'), (4, 'Azzurro');
INSERT INTO taglie (prodotto_id, taglia) VALUES (4, '30'), (4, '32'), (4, '34'), (4, '36');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(4, 'Grigio', 'img/jeans1.jpg'),
(4, 'Azzurro', 'img/jeans1_verde.jpg');

-- Jeans Azzurro (ID 5)
INSERT INTO colori (prodotto_id, colore) VALUES (5, 'Azzurro'), (5, 'Blu');
INSERT INTO taglie (prodotto_id, taglia) VALUES (5, '30'), (5, '32'), (5, '34'), (5, '36');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(5, 'Azzurro', 'img/jeans2.jpg'),
(5, 'Blu', 'img/jeans3.jpg');

-- Pantalone Elegante (ID 6)
INSERT INTO colori (prodotto_id, colore) VALUES (6, 'Beige'), (6, 'Verde'), (6, 'Viola');
INSERT INTO taglie (prodotto_id, taglia) VALUES (6, '30'), (6, '32'), (6, '34'), (6, '36');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(6, 'Beige', 'img/pantaloni1_beige.jpg'),
(6, 'Verde', 'img/pantaloni1_verde.jpg'),
(6, 'Viola', 'img/pantaloni1_viola.jpg');

-- Pantalone (ID 7)
INSERT INTO colori (prodotto_id, colore) VALUES (7, 'Beige'), (7, 'Grigio');
INSERT INTO taglie (prodotto_id, taglia) VALUES (7, '30'), (7, '32'), (7, '34'), (7, '36');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(7, 'Beige', 'img/pantalone2.jpg'),
(7, 'Grigio', 'img/pantalone2_grigio.jpg');

-- CAPPOTTI
INSERT INTO prodotti (nome, descrizione, prezzo, categoria) VALUES
('Cappotto', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'cappotti'),
('Cappotto', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'cappotti');

-- Cappotto ID 8
INSERT INTO colori (prodotto_id, colore) VALUES (8, 'Beige'), (8, 'Grigio');
INSERT INTO taglie (prodotto_id, taglia) VALUES (8, 'M'), (8, 'L'), (8, 'XL');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(8, 'Beige', 'img/cappotto1_beige.jpg'),
(8, 'Grigio', 'img/cappotto1_grigio.jpg');

-- Cappotto ID 9
INSERT INTO colori (prodotto_id, colore) VALUES (9, 'Verde'), (9, 'Marrone');
INSERT INTO taglie (prodotto_id, taglia) VALUES (9, 'M'), (9, 'L'), (9, 'XL');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(9, 'Verde', 'img/cappotto2.jpg'),
(9, 'Marrone', 'img/cappotto3.jpg');

-- ACCESSORI
INSERT INTO prodotti (nome, descrizione, prezzo, categoria) VALUES
('Cintura in pelle', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'accessori'),
('Orecchini', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'accessori'),
('Borsa in pelle', 'Denim elasticizzato, perfetto per ogni outfit.', 49.99, 'accessori');

-- Cintura (ID 10)
INSERT INTO colori (prodotto_id, colore) VALUES (10, 'Nera'), (10, 'Marrone');
INSERT INTO taglie (prodotto_id, taglia) VALUES (10, 'M'), (10, 'L'), (10, 'XL');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(10, 'Nera', 'img/cintura1.jpg'),
(10, 'Marrone', 'img/cintura2.jpg');

-- Orecchini (ID 11)
INSERT INTO colori (prodotto_id, colore) VALUES (11, 'Fiore'), (11, 'Punta');
INSERT INTO taglie (prodotto_id, taglia) VALUES (11, 'One size');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(11, 'Fiore', 'img/orecchini1.jpg'),
(11, 'Punta', 'img/orecchini2.jpg');

-- Borsa (ID 12)
INSERT INTO colori (prodotto_id, colore) VALUES (12, 'Nera'), (12, 'Marrone');
INSERT INTO taglie (prodotto_id, taglia) VALUES (12, 'One size');
INSERT INTO immagini (prodotto_id, colore, url) VALUES
(12, 'Nera', 'img/borsa1.jpg'),
(12, 'Marrone', 'img/borsa2.jpg');
