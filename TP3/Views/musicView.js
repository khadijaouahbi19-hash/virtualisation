// Vue : s'occupe uniquement de fabriquer le HTML

const sourceNames = {
    apple: 'Apple Music',
    spotify: 'Spotify',
    random: 'Random Music'
};

// Protection du HTML (contre les failles XSS)
function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entities[character];
    });
}

// Une carte HTML pour une chanson
function renderSongCard(song) {
    const image = song.image || song.imageUrl || '';

    return `
        <div class="card">
            <div class="image-container">
                ${
                    image
                        ? `<img src="${escapeHTML(image)}"
                                alt="Pochette de ${escapeHTML(song.titre)}">`
                        : '<div class="no-image">🎵</div>'
                }
                <span class="rank">#${escapeHTML(song.classement)}</span>
            </div>

            <div class="card-info">
                <h3>${escapeHTML(song.titre)}</h3>
                <p>${escapeHTML(song.artiste)}</p>
            </div>
        </div>
    `;
}

// La liste déroulante, générée à partir de sourceNames
function renderOptions(providerName) {
    return Object.entries(sourceNames).map(([key, label]) => `
        <option value="${key}" ${providerName === key ? 'selected' : ''}>
            ${label}
        </option>
    `).join('');
}

// La page principale
function renderHomePage(songs, providerName) {
    const sourceName = sourceNames[providerName];
    const listeSongs = songs.map(renderSongCard).join('');

    return `
    <!DOCTYPE html>
    <html lang="fr">

    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Top 10 Music</title>

        <style>
            * { box-sizing: border-box; }

            body {
                margin: 0;
                padding: 30px;
                font-family: Arial, sans-serif;
                background: #f3f4f6;
                color: #222;
            }

            header { text-align: center; margin-bottom: 35px; }
            header h1 { font-size: 36px; margin-bottom: 10px; }
            header p { color: #666; }

            .selection { text-align: center; margin-bottom: 35px; }

            select, button {
                padding: 12px 18px;
                border-radius: 8px;
                border: 1px solid #ccc;
                font-size: 15px;
                cursor: pointer;
            }

            button { background: #222; color: white; border: none; }
            button:hover { background: #444; }

            .songs-grid {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
                gap: 25px;
                max-width: 1200px;
                margin: auto;
            }

            .card {
                background: white;
                border-radius: 15px;
                overflow: hidden;
                box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                transition: transform 0.2s;
            }

            .card:hover { transform: translateY(-5px); }

            .image-container {
                position: relative;
                height: 220px;
                background: #ddd;
            }

            .image-container img {
                width: 100%;
                height: 100%;
                object-fit: cover;
            }

            .no-image {
                display: flex;
                align-items: center;
                justify-content: center;
                height: 100%;
                font-size: 60px;
            }

            .rank {
                position: absolute;
                top: 12px;
                left: 12px;
                background: #222;
                color: white;
                padding: 8px 12px;
                border-radius: 20px;
                font-weight: bold;
            }

            .card-info { padding: 18px; }
            .card-info h3 { margin: 0 0 10px; font-size: 18px; }
            .card-info p { margin: 0; color: #777; }

            footer { text-align: center; margin-top: 40px; color: #777; }
        </style>
    </head>

    <body>

        <header>
            <h1>🎵 Top 10 Music</h1>
            <p>Découvrez les chansons les plus populaires</p>
        </header>

        <div class="selection">
            <form method="GET" action="/">
                <select name="provider">
                    ${renderOptions(providerName)}
                </select>
                <button type="submit">Afficher</button>
            </form>
        </div>

        <h2 style="text-align:center; margin-bottom:25px;">
            Top 10 - ${escapeHTML(sourceName)}
        </h2>

        <div class="songs-grid">
            ${listeSongs}
        </div>

        <footer>
            Application réalisée avec Node.js et Docker
        </footer>

    </body>
    </html>
    `;
}

// Page d'erreur (400, 404, 500...)
function renderError(title, message = '') {
    return `
        <h1>${escapeHTML(title)}</h1>
        ${message ? `<p>Erreur : ${escapeHTML(message)}</p>` : ''}
        <a href="/">Retour</a>
    `;
}

module.exports = { renderHomePage, renderError };