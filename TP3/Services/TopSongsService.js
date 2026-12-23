class TopSongsService {

    constructor(providers) {
        this.providers = providers; // injection de dépendances
    }
    async getTop10(providerName) {

        const provider = this.providers[providerName];

        if (!provider) {
            throw new Error("Provider inconnu");
        }

        const songs = await provider.getTop10();

        return songs;
    }

}

module.exports = TopSongsService;