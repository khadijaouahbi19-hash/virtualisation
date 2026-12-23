const { renderHomePage, renderError } = require('../Views/musicView');

class MusicController {

    constructor(musicService) {
        this.musicService = musicService;//injection de dependances
    }

    // Envoie une réponse HTML au navigateur
    send(res, status, html) {
        res.writeHead(status, {
            'Content-Type': 'text/html; charset=utf-8'
        });
        res.end(html);
    }

    // Action principale : afficher le Top 10
    async showTopSongs(url, res) {

        // 1. Lire le provider choisi dans l'URL
        const providerName = url.searchParams.get('provider') || 'apple';

        // 2. Vérifier qu'il existe
        if (!this.musicService.hasProvider(providerName)) {
            return this.send(res, 400, renderError('Source musicale inconnue'));
        }

        try {
            // 3. Demander les chansons au service
            const songs = await this.musicService.getTop10(providerName);

            // 4. Demander à la vue de fabriquer la page
            const html = renderHomePage(songs, providerName);

            // 5. Envoyer la réponse
            this.send(res, 200, html);

        } catch (error) {
            console.error('Erreur :', error);

            this.send(
                res,
                500,
                renderError('Impossible de récupérer les chansons', error.message)
            );
        }
    }

    // Action : page introuvable
    notFound(res) {
        this.send(res, 404, renderError('404 - Page introuvable'));
    }
}

module.exports = MusicController;