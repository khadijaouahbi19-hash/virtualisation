
const MusicProvider = require('./MusicProvider');

class SpotifyProvider extends MusicProvider {

    async getTop10() {

        const API_URL =
            'https://charts-spotify-com-service.spotify.com/public/v0/charts';

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`Erreur Spotify : ${response.status}`);
        }

        const data = await response.json();

        const entries =
            data.chartEntryViewResponses[0].entries;

        return entries.slice(0, 10).map(entry => ({
            classement: entry.chartEntryData.currentRank,

            titre: entry.trackMetadata.trackName,

            artiste: entry.trackMetadata.artists
                .map(artist => artist.name)
                .join(', '),

            image: entry.trackMetadata.displayImageUri
        }));
    }
}

module.exports = SpotifyProvider;
