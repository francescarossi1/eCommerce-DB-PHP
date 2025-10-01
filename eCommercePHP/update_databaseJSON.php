<?php
$host = 'localhost';
$db   = 'negozio_abbigliamento';
$user = 'root'; // <-- Cambia con il tuo username
$pass = ''; // <-- Cambia con la tua password
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);

    // Categorie da esportare
    $categorie = ['tshirt', 'pantaloni', 'cappotti', 'accessori'];
    $output = [];

    foreach ($categorie as $categoria) {
        $stmt = $pdo->prepare("SELECT * FROM prodotti WHERE categoria = ?");
        $stmt->execute([$categoria]);
        $prodotti = $stmt->fetchAll();

        $output[$categoria] = [];

        foreach ($prodotti as $prodotto) {
            $id = $prodotto['id'];

            // Colori
            $stmtColori = $pdo->prepare("SELECT colore FROM colori WHERE prodotto_id = ?");
            $stmtColori->execute([$id]);
            $colori = array_column($stmtColori->fetchAll(), 'colore');

            // Taglie
            $stmtTaglie = $pdo->prepare("SELECT taglia FROM taglie WHERE prodotto_id = ?");
            $stmtTaglie->execute([$id]);
            $taglie = array_column($stmtTaglie->fetchAll(), 'taglia');

            // Immagini
            $stmtImg = $pdo->prepare("SELECT colore, url FROM immagini WHERE prodotto_id = ?");
            $stmtImg->execute([$id]);
            $imgAssoc = [];
            foreach ($stmtImg as $img) {
                $imgAssoc[$img['colore']] = $img['url'];
            }

            $output[$categoria][] = [
                'nome' => $prodotto['nome'],
                'descrizione' => $prodotto['descrizione'],
                'prezzo' => floatval($prodotto['prezzo']),
                'colori' => $colori,
                'taglie' => $taglie,
                'immagini' => $imgAssoc
            ];
        }
    }

    // Scrivi il file JSON
    file_put_contents('prodotti.json', json_encode($output, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    echo "File prodotti.json generato correttamente.";

} catch (PDOException $e) {
    echo "Errore connessione: " . $e->getMessage();
}
?>
