import { ConcertCollection } from "@/models/ConcertCollection.js";
class Artist {
    id = ''
    name = ''
    concertCollection = new ConcertCollection(this);

    /**
     * gets the concerts that belong to the artist
     * @returns {Concert[]}
     */
    get concerts() {
        return this.concertCollection.concerts;
    }
    constructor( name, id = crypto.randomUUID() ) {
        this.id = id;
        this.name = name;

    }
    /**
     *returns artist name as a string
     * @returns {string}
     */
    toString(){
        return this.name;
    }
    // GETS THE LISTS OF FILTERED AND SORTED CONCERTS
    /**
     * returns the artists upcoming concerts sorted by date
     * @returns {Concert[]} an array of upcoming concerts
     */
    upcomingConcerts() {
        return this.concertCollection.filterUpcomingConcerts();
    }
    /**
     * returns the artist's past concerts sorted by date
     * @returns {Concert[]} an array of past concerts
     */
    pastConcerts() {
        return this.concertCollection.filterPastConcerts();
    }
    /**
     * gets the total number of unique venues for the artist
     * @returns {number} the number of unique venues
     */
    getUniqueVenueCount() {
        const venues = [];
        //loops through each concert to check for unique venues
        this.concerts.forEach(concert => {
            //adds the venue if it does not already exist in the array
            if (!venues.includes(concert.venue.name)) {
                venues.push(concert.venue.name);
            }
        });

        return venues.length;
    }
    /**
     * gets the total number of unique songs for the artist
     * @returns {number} the number of unique songs
     */
    getUniqueSongCount() {
        const songs = [];
        //loops through each concert and its setlist
        this.concerts.forEach(concert => {
            concert.setlist.forEach(song => {
                //adds the song if it does not already exist in the array
                if (!songs.includes(song)) {
                    songs.push(song);
                }
            });
        });

        return songs.length;
    }
    /**
     * gets the date the artist was last seen
     * @returns {string} the formatted date or N/A if no past concerts exist
     */
    lastSeen() {
        const concerts = this.pastConcerts();
        //checks if the artist has any past concerts
        if (concerts.length === 0) {
            return 'N/A';
        }
        //returns the formatted date of the most recent concert
        return concerts[0].formattedDate();
    }
    /**
     * gets the number of times each song has been heard
     * @returns {Object<string, number>} song names and their play counts
     */
    getIndividualSongCount() {
        const counts = {};
        //loops through each past concert and its setlist
        this.pastConcerts().forEach(concert => {
            concert.setlist.forEach(song => {
                //initializes the count if the song does not exist in the object
                if (!counts[song]) {
                    counts[song] = 0;
                }
                //increments the count for the song
                counts[song]++;
            });
        });
        return counts;
    }
    /**
     * gets the number of times the artist has been seen at each venue
     * @returns {Object<string, number>} venue names and their concert counts
     */
    getIndividualVenueCount() {
        const counts = {};
        //loops through each past concert to get its venue
        this.pastConcerts().forEach(concert => {
            const venue = concert.venue.name;
            //initializes the count if the venue does not exist in the object
            if (!counts[venue]) {
                counts[venue] = 0;
            }
            //increments the count for the venue
            counts[venue]++;
        });
        return counts;
    }
    /**
     * gets the five most frequently heard songs for the artist
     * @returns {string[]} an array of up to five song names
     */
    getTopFiveSongs() {
        const counts = this.getIndividualSongCount();
        //creates an array of song names from the counts object
        //Object.keys: creates an array from the original object excluding the associated counts
        const songs = Object.keys(counts);
        //sorts the songs by play count from highest to lowest
        songs.sort((a, b) => counts[b] - counts[a]);
        //returns the first five songs from the sorted array
        return songs.slice(0, 5);
    }
    /**
     * gets the five venues where the artist has been seen most frequently
     * @returns {string[]} an array of up to five venue names
     */
    getTopFiveVenues(){
        const counts = this.getIndividualVenueCount();
        //creates an array of venue names from the counts object
        //Object.keys: creates an array from the original object excluding the associated counts
        const venues = Object.keys(counts);
        //sorts the venues by concert count from highest to lowest
        venues.sort((a, b) => counts[b] - counts[a]);
        //returns the first five venues from the sorted array
        return venues.slice(0, 5);
    }

    /**
     * gets the first song in the array of top songs to display most frequently heard song
     * @returns {string} returns a string as the top song if there is one if not returns N/A
     */
    getMostFrequentSong(){
        //gets the top 5 songs
        const songs = this.getTopFiveSongs();
        //returns N/A if there are no songs
        if (songs.length === 0) {
            return 'N/A';
        }
        //returns first song in the array
        return songs[0];
    }

    /**
     * gets the first venue in the array of top venues to display most frequently visited venue
     * @returns {string} returns a string as the top venue if there is one if not returns N/A
     */
    getMostFrequentVenue(){
        //gets the top 5 venues
        const venues = this.getTopFiveVenues();
        //returns N/A if there are no venues
        if (venues.length === 0) {
            return 'N/A';
        }
        //returns first venue in the array
        return venues[0];
    }
    /**
     * converts an Artist instance into data that can be stored in Firestore
     * @param {Artist} artist - the artist being stored
     * @returns {Object} the artist data
     */
    static toFirestore(artist) {
        return {
            name: artist.name
        };
    }

    /**
     * converts a Firestore document into an Artist instance
     * @param snapshot - the artist document retrieved from Firestore
     * @returns {Artist} the reconstructed artist
     */
    static fromFirestore(snapshot) {
        const data = snapshot.data();
        //reconstructs the Artist instance while preserving its Firestore document id
        return new Artist(data.name, snapshot.id);
    }
}

export {Artist}