import {loadConcerts, updateConcert, deleteConcert} from "@/firebase/firebase.js";

export class ConcertCollection {
    concerts = [];
    //stores the function used to stop the concert listener
    stopConcertListener = null;
    constructor(artist, concerts = []) {
        this.artist = artist;
        this.concerts = concerts;
    }

    /**
     * links concert to its artist and adds it to the collection
     * @param concert the concert being pushed
     */
    addConcert(concert) {
        concert.artist = this.artist;
        this.concerts.push(concert);
        console.log(this.concerts);
    }

    /**
     * deletes a concert from firestore
     * @param {string} uid - the authenticated user's id
     * @param {Concert} concert - the concert being deleted
     */
    async deleteConcert(uid, concert) {
        //deletes the concert using its firestore document id
        await deleteConcert(uid, this.artist.id, concert.id);
    }
    // TAKE DATE CHECKS AND FILTERS/SORTS THE DATES
    /**
     * filters all concerts by if the date is today or upcoming
     * @returns {Concert[]} array of concerts returned
     */
    filterUpcomingConcerts() {
        //finds concerts later than or on today and stores it in matches
        const matches = this.concerts.filter(concert => concert.dateUpcoming())
        //return upcoming array sorted
        return matches.sort((a, b) => a.date.localeCompare(b.date))
    }
    /**
     * filters all concerts by if the date is past
     * @returns {Concert[]} array of concerts returned
     */
    filterPastConcerts() {
        //finds concerts before today and stores it in matches
        const matches = this.concerts.filter(concert => concert.datePast());
        //returns past array sorted
        return matches.sort((a, b) => b.date.localeCompare(a.date));
    }
    //starts listening for changes to the artist's concerts in firestore
    startListening(uid) {
        this.stopConcertListener = loadConcerts(uid, this.artist.id, this);
    }
    //stops listening for changes to the artist's concerts in firestore
    stopListening() {
        //checks if a concert listener exists
        if (this.stopConcertListener) {
            this.stopConcertListener();
            this.stopConcertListener = null;
        }
    }
    /**
     * saves changes to an existing concert in firestore
     * @param {string} uid - the authenticated user's id
     * @param {Concert} concert - the updated concert
     */
    async saveChanges(uid, concert) {
        await updateConcert(uid, this.artist.id, concert);
    }
}