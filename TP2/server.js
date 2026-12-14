
const http = require('http');

// URL du site externe Apple RSS
const API_URL =
    'https://itunes.apple.com/ca/rss/topsongs/limit=10/json';

// Fonction pour protéger les données affichées dans HTML
function escapeHTML(text) {
    return String(text ?? '').replace(/[&<>"']/g, char => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[char]);
}

// Création du serveur
const server = http.createServer(async (req, res) => {

    // Vérifier la requête du navigateur
    if (req.method === 'GET' && req.url === '/') {

        try {
            // 1. Communication avec le site externe
            console.log('Connexion à Apple RSS...');

            const response = await fetch(API_URL);

            // Vérifier si la réponse est correcte
            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des données');
            }

            // 2. Récupérer les données au format JSON
            const data = await response.json();

            // 3. Parser et extraire les informations
            const songs = data.feed.entry.map((song, index) => {

                return {
                    classement: index + 1,

                    titre: song['im:name'].label,

                    artiste: song['im:artist'].label,

                    image: song['im:image'][
                        song['im:image'].length - 1
                    ].label
                };

            });

            const listeSongs = songs.map(song => `
                <div class="card">

                    <div class="image-container">
                        <img
                            src="${escapeHTML(song.image)}"
                            alt="${escapeHTML(song.titre)}"
                            loading="lazy"
                        >

                        <span class="rank">
                            #${song.classement}
                        </span>
                    </div>

                    <div class="card-info">

                        <h3>${escapeHTML(song.titre)}</h3>

                        <p>${escapeHTML(song.artiste)}</p>

                    </div>

                </div>
            `).join('');

            // Envoyer le résultat au navigateur
            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8'
            });

            res.end(`
                <!DOCTYPE html>
                <html lang="fr">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">

                    <title>Apple Music Top 10</title>

                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            background: #f3f4f6;
                            margin: 0;
                            padding: 30px;
                        }

                        .container {
                            max-width: 1100px;
                            margin: auto;
                            background: white;
                            padding: 25px;
                            border-radius: 15px;
                        }

                        h1 {
                            text-align: center;
                            color: #d71920;
                            margin-bottom: 30px;
                        }

                        /* Organisation des cartes */
                        .songs-grid {
                            display: grid;

                            grid-template-columns: repeat(
                                auto-fit,
                                minmax(220px, 1fr)
                            );

                            gap: 25px;
                        }

                        /* Style de chaque carte */
                        .card {
                            background: white;
                            border-radius: 12px;
                            overflow: hidden;

                            box-shadow: 0 3px 10px rgba(0,0,0,0.10);

                            transition: transform 0.3s, box-shadow 0.3s;
                        }

                        /* Effet au survol */
                        .card:hover {
                            transform: translateY(-5px);

                            box-shadow: 0 8px 20px rgba(0,0,0,0.15);
                        }

                        /* Conteneur de l'image */
                        .image-container {
                            position: relative;
                            width: 100%;
                            aspect-ratio: 1 / 1;
                        }

                        /* Image de l'album */
                        .image-container img {
                            width: 100%;
                            height: 100%;
                            object-fit: cover;
                        }

                        /* Classement */
                        .rank {
                            position: absolute;
                            top: 12px;
                            left: 12px;

                            background: #d71920;
                            color: white;

                            padding: 8px 13px;
                            border-radius: 20px;

                            font-weight: bold;
                            font-size: 16px;
                        }

                        /* Informations de la chanson */
                        .card-info {
                            padding: 15px;
                        }

                        .card-info h3 {
                            margin: 0 0 10px;
                            font-size: 17px;
                            color: #222;

                            white-space: nowrap;
                            overflow: hidden;
                            text-overflow: ellipsis;
                        }

                        .card-info p {
                            margin: 0;
                            color: #777;
                            font-size: 14px;
                        }

                        /* Source */
                        .source {
                            text-align: center;
                            color: gray;
                            margin-top: 30px;
                        }
                    </style>
                </head>

                <body>

                    <div class="container">

                        <h1>🎵 Apple Music Top 10</h1>

                        <div class="songs-grid">

                            ${listeSongs}

                        </div>

                        <p class="source">
                            Classement récupéré depuis Apple RSS
                        </p>

                    </div>

                </body>
                </html>
            `);

        } catch (error) {

            console.error(error);

            res.writeHead(500, {
                'Content-Type': 'text/html; charset=utf-8'
            });

            res.end(`
                <h1>Erreur de récupération</h1>
                <p>Impossible de récupérer les chansons depuis Apple RSS.</p>
                <a href="/">Réessayer</a>
            `);
        }

    } else {

        res.writeHead(404, {
            'Content-Type': 'text/plain; charset=utf-8'
        });

        res.end('Page non trouvée');
    }

});

// Démarrage du serveur
server.listen(4000, '0.0.0.0', () => {
    console.log('Application démarrée sur le port 4000');
});
