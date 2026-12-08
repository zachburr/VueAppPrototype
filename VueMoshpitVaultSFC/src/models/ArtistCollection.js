import {Artist} from "@/models/Artist.js";
import {Concert} from "@/models/Concert.js";
import {Venue} from "@/models/Venue.js";
import {loadArtists, saveArtist, saveConcert, deleteArtist, hasConcerts} from "@/firebase/firebase.js";

export class ArtistCollection {
    artists = [];
    /** @type {string|null} */
    uid = null;//stores the authenticated user's id for firestore operations

    //stores the function used to stop the artist listener
    stopArtistListener = null;
    constructor(artists = []) {
        this.artists = artists;
    }
    /**
     * Adds an artist to the collection
     * @param artist {Artist}
     *
     */
    async addArtist(artist) {
        //passes the artist and uid to saveArtist to store in the database
        const docRef = await saveArtist(this.uid, artist);
        //turns the artist id in the firestore document id
        artist.id = docRef.id;
    }
    /**
     * finds an artist in the collection by name
     * @param {string} name name of the artist
     * @returns {Artist} matching artist
     */
    findArtist(name) {
        return this.artists.find(artist => artist.name === name);
    }
    // COMBINES AND SORTS ALL FILTERED CONCERTS
    /**
     * loops through all artists and returns the concerts that happen on or after today
     * @returns {Concert[]}
     */
    allUpcomingConcerts(){
        const upcoming = [];

        this.artists.forEach(artist => {
            const matches = artist.upcomingConcerts();
            upcoming.push(...matches);
        });
        return upcoming.sort((a, b) => a.date.localeCompare(b.date));
    }

    /**
     * loops through all artists and returns the concerts that happened before today
     * @returns {Concert[]}
     */
    allPastConcerts(){
        const past = [];

        this.artists.forEach(artist => {
            const matches = artist.pastConcerts();
            past.push(...matches);
        });
        return past.sort((a, b) => a.date.localeCompare(b.date));
    }
    /**
     * checks an artists name if it already exists uses it otherwise adds a new artist
     * @param {string} name the name of the artist
     * @returns {Artist} existing or created artist
     */
    async artistCheck(name) {
        let artist = this.findArtist(name);

        if (artist === undefined) {
            artist = new Artist(name);
            await this.addArtist(artist);
        }
        return artist;
    }
    /**
     * finds or creates the artist, creates a new concert, and adds it to the artists ConcertCollection
     * @param {Object} concert the concert added from the form
     */
    async addConcertToArtist(concert) {
        const artist = await this.artistCheck(concert.artist);
        const venue = new Venue(concert.venue.name, concert.venue.address, concert.venue.lat, concert.venue.long, concert.venue.placeId);
        const newConcert = new Concert(concert.date, venue);
        //saves the concert to the artist's concerts subcollection in firestore
        const docRef = await saveConcert(this.uid, artist.id, newConcert);
        //replaces the original concert id with the firestore document id
        newConcert.id = docRef.id;
        return newConcert.id;
    }

    /**
     * gets the names of all artists in the collection
     * @returns {string[]} array of artist names
     */
    getArtistNames() {
        return this.artists.map(artist => artist.name);
    }

    /**
     * gets a list of unique venue names from all the artists concerts
     * @returns {string[]} array of unique venue names
     */
    getVenueNames() {
        const venues = []
        this.artists.forEach(artist =>{
            const matches = artist.concerts.map(concert => concert.venue.name);
            venues.push(...matches);
        })
        return [...new Set(venues)];
    }

    /**
     * moves a concert to a different artist and removes the old artist
     * if they no longer have any concerts
     * @param {Concert} concert - The concert being reassigned
     * @param {string} artistName - The name of the new artist
     */
    async changeConcertArtist(concert, artistName) {
        //stops if the concert already belongs to the selected artist
        if (concert.artist.name === artistName) {
            return;
        }
        //saves the original artist and finds or creates the new artist
        const oldArtist = concert.artist;
        const newArtist = await this.artistCheck(artistName);
        //saves the concert to the new artist's concerts subcollection
        await saveConcert(this.uid, newArtist.id, concert);
        //deletes the concert from the original artist's concerts subcollection
        await oldArtist.concertCollection.deleteConcert(this.uid, concert);
        //removes the original artist if they have no remaining concerts
        await this.removeEmptyArtist(oldArtist);
    }
    /**
     * filters past concerts by artist name or venue name
     * @param {string} keyword the search term entered by the user
     * @param {Concert[]} concerts the concerts being filtered
     * @returns {Concert[]} an array of concerts matching the keyword
     */
    filterConcerts(keyword, concerts) {
        //checks if the artist name or venue name contains the keyword regardless of capitalization
        return concerts.filter(concert =>
            concert.artistName().toLowerCase().includes(keyword.toLowerCase()) ||
            concert.venue.name.toLowerCase().includes(keyword.toLowerCase())
        );
    }
    /**
     * filters artists by artist name
     * @param {string} keyword the search term entered by the user
     * @returns {Artist[]} an array of artists matching the keyword
     */
    filterArtists(keyword) {
        //checks if the artist name contains the keyword regardless of capitalization
        return this.artists.filter(artist =>
            artist.name.toLowerCase().includes(keyword.toLowerCase())
        );
    }
    /**
     * gets the venues from all past concerts
     * @returns {Venue[]} array of venue objects
     */
    getVenues() {
        return this.allPastConcerts().map(concert => concert.venue);
    }
    //starts listening for changes to the user's artists in firestore
    startListening() {
        //loads the artists and stores the function used to stop the listener
        this.stopArtistListener = loadArtists(this.uid, this.artists);
    }
    //stops listening for changes to the user's artists in firestore
    stopListening() {
        //checks if an artist listener exists
        if (this.stopArtistListener) {
            this.stopArtistListener();
            this.stopArtistListener = null;
        }
        //stops the concert listener belonging to each artist
        this.artists.forEach(artist => {
            artist.concertCollection.stopListening();
        });
    }
    /**
     * deletes an artist from firestore
     * @param {Artist} artist - the artist being deleted
     */
    async deleteArtist(artist) {
        await deleteArtist(this.uid, artist.id);
    }
    /**
     * removes an artist if they no longer have any concerts in firestore
     * @param {Artist} artist - the artist being checked
     */
    async removeEmptyArtist(artist) {
        //checks if the artist has any remaining concerts in firestore
        const hasRemainingConcerts = await hasConcerts(this.uid, artist.id);
        //deletes the artist if no concerts remain
        if (!hasRemainingConcerts) {
            await this.deleteArtist(artist);
        }
    }
}