import {Venue} from '@/models/Venue.js'
class Concert {
    constructor(
        date,
        venue,
        rating = 0,
        setlist = [],
        photos = [],
        videos = [],
        ticketPrice = 0,
        seat = '',
        attendedWith = '',
        notes = '',
        id = crypto.randomUUID(),  ) {
        this.date = date;
        this.venue = venue;
        this.rating = rating;
        this.setlist = setlist;
        this.photos = photos;
        this.videos = videos;
        this.ticketPrice = ticketPrice;
        this.seat = seat;
        this.attendedWith = attendedWith;
        this.notes = notes;
        this.id = id
    }
    toJSON(){
        const { _artist, ...publicFields} = this;
        return publicFields;
    }
    _artist;

    /**
     *
     * @param artist {Artist}
     */
    set artist(artist) {
        this._artist = artist;
    }

    /**
     *
     * @returns Artist
     */
    get artist() {
        return this._artist;
    }

    artistName(){
        return this._artist.name;
    }
    // DATE CHECKS
    /**
     * checks whether the concert date is today or in the future
     * @returns {boolean} true if the concert is upcoming otherwise false
     */
    dateUpcoming() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(this.date + "T00:00:00") >= today;
    }
    /**
     * checks whether the concert date is before today
     * @returns {boolean} true if the concert is before today otherwise false
     */
    datePast() {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return new Date(this.date + "T00:00:00") < today;
    }
    /**
     * Checks whether the concert is today or within the next six days.
     * @returns {boolean}
     */
    dateSoon() {
        const nextWeek = new Date();
        nextWeek.setHours(0, 0, 0, 0);
        nextWeek.setDate(nextWeek.getDate() + 7);

        return this.dateUpcoming() &&
            new Date(this.date + 'T00:00:00') < nextWeek;
    }
    /**
     * Formats the concert date for display.
     * @returns {string} The formatted concert date.
     */
    formattedDate(){
        //Adding T00:00:00 uses local midnight so timezone conversion doesn't display the previous day
        return new Date(this.date + 'T00:00:00').toLocaleDateString('en-US')
    }

    /**
     * Updates the concert's date and venue using the edited values.
     * @param {Object} changes - The edited concert information.
     */
    updateConcert(changes) {
        this.date = changes.date;

        //creates a new venue instance if the place id has changed
        if (this.venue.placeId !== changes.venue.placeId) {
            this.venue = new Venue(
                changes.venue.name,
                changes.venue.address,
                changes.venue.lat,
                changes.venue.long,
                changes.venue.placeId
            );
        }
    }

    /**
     * updates the concert's setlist
     * @param {string[]} setlist - the updated list of songs
     */
    updateSetlist(setlist) {
        this.setlist = setlist;
    }
    /**
     * updates the concert's photos
     * @param {string[]} photos - the updated list of photos
     */
    updatePhotos(photos) {
        this.photos = photos;
    }
    /**
     * updates the concert's videos
     * @param {string[]} videos - the updated list of videos
     */
    updateVideos(videos) {
        this.videos = videos;
    }

    /**
     * updates the concert's info
     * @param {Object} info - the updated information for ticket price, seat, who you went with, and additional notes
     */
    updateInfo(info) {
        this.ticketPrice = info.ticketPrice;
        this.seat = info.seat;
        this.attendedWith = info.attendedWith;
        this.notes = info.notes;
    }
    /**
     * updates the concert's videos
     * @param {number} rating - the updated list of videos
     */
    updateRating(rating) {
        this.rating = rating;
    }
    /**
     * converts a Concert instance into data that can be stored in Firestore
     * @param {Concert} concert - the concert being stored
     * @returns {Object} the concert data
     */
    static toFirestore(concert) {
        return {
            date: concert.date,
            //stores the venue's place id for retrieving its details from google
            venue: {
                placeId: concert.venue.placeId
            },
            rating: concert.rating,
            setlist: concert.setlist,
            photos: concert.photos,
            videos: concert.videos,
            ticketPrice: concert.ticketPrice,
            seat: concert.seat,
            attendedWith: concert.attendedWith,
            notes: concert.notes
        };
    }
    /**
     * converts a Firestore document into a Concert instance
     * @param snapshot - the concert document retrieved from Firestore
     * @returns {Concert} the reconstructed concert
     */
    static fromFirestore(snapshot) {
        const data = snapshot.data();
        //reconstructs the venue using its saved google place id
        const venue = new Venue('', '', null, null, data.venue.placeId);
        return new Concert(
            data.date,
            venue,
            data.rating,
            data.setlist,
            data.photos,
            data.videos,
            data.ticketPrice,
            data.seat,
            data.attendedWith,
            data.notes,
            snapshot.id
        );
    }
}
export {Concert};