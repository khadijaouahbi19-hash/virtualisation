const http = require('http');

const AppleProvider = require('./Providers/AppleProvider');
const SpotifyProvider = require('./Providers/SpotifyProvider');
const RandomProvider = require('./Providers/RandomProvider');
const TopSongsService = require('./Services/TopSongsService');
const MusicController = require('./Controllers/MusicController');

const PORT = 4000;

// 1. Création des providers
const providers = {
    apple: new AppleProvider(),
    spotify: new SpotifyProvider(),
    random: new RandomProvider()
};

// 2. Création du service (injection des providers)
const musicService = new TopSongsService(providers);

// 3. Création du contrôleur (injection du service)
const musicController = new MusicController(musicService);

// 4. Création du serveur : routage uniquement
const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://localhost:${PORT}`);

    if (url.pathname === '/') {
        return musicController.showTopSongs(url, res);
    }

    musicController.notFound(res);
});

// 5. Démarrer le serveur
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
});