const MusicProvider = require('./MusicProvider');

class AppleProvider extends MusicProvider {

    async getTop10() {

        const API_URL =
            'https://itunes.apple.com/ca/rss/topsongs/limit=10/json';

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Erreur Apple RSS");
        }

        const data = await response.json();

        return data.feed.entry.map((song, index) => {

            return {
                classement: index + 1,
                titre: song['im:name'].label,
                artiste: song['im:artist'].label,
                image: song['im:image'][
                    song['im:image'].length - 1
                ].label
            };

        });
    }
}

module.exports = AppleProvider;