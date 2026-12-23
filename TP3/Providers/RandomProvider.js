
const MusicProvider = require('./MusicProvider');

class RandomProvider extends MusicProvider {

    async getTop10() {

        const songs = [
            {
                titre: "Flowers",
                artiste: "Miley Cyrus",
                image: "https://picsum.photos/300?random=1"
            },
            {
                titre: "Blinding Lights",
                artiste: "The Weeknd",
                image: "https://picsum.photos/300?random=2"
            },
            {
                titre: "Shape of You",
                artiste: "Ed Sheeran",
                image: "https://picsum.photos/300?random=3"
            },
            {
                titre: "Believer",
                artiste: "Imagine Dragons",
                image: "https://picsum.photos/300?random=4"
            },
            {
                titre: "Yellow",
                artiste: "Coldplay",
                image: "https://picsum.photos/300?random=5"
            },
            {
                titre: "Perfect",
                artiste: "Ed Sheeran",
                image: "https://picsum.photos/300?random=6"
            },
            {
                titre: "Levitating",
                artiste: "Dua Lipa",
                image: "https://picsum.photos/300?random=7"
            },
            {
                titre: "Easy On Me",
                artiste: "Adele",
                image: "https://picsum.photos/300?random=8"
            },
            {
                titre: "As It Was",
                artiste: "Harry Styles",
                image: "https://picsum.photos/300?random=9"
            },
            {
                titre: "Dance Monkey",
                artiste: "Tones and I",
                image: "https://picsum.photos/300?random=10"
            },
            {
                titre: "Shivers",
                artiste: "Ed Sheeran",
                image: "https://picsum.photos/300?random=11"
            },
            {
                titre: "Save Your Tears",
                artiste: "The Weeknd",
                image: "https://picsum.photos/300?random=12"
            }
        ];

        // Mélanger les chansons aléatoirement
        const shuffled = songs.sort(() => Math.random() - 0.5);

        // Sélectionner les 10 premières chansons
        return shuffled.slice(0, 10).map((song, index) => ({
            classement: index + 1,
            titre: song.titre,
            artiste: song.artiste,
            image: song.image
        }));
    }
}

module.exports = RandomProvider;
