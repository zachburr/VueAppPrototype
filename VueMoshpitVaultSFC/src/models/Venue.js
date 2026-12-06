import GoogleMapsAPI from "@/API/GoogleMapsAPI.js";

class Venue {
    constructor(name, address = '', latitude = null, longitude = null, placeId = '') {
        this.name = name;
        this.address = address;
        this.latitude = latitude;
        this.longitude = longitude;
        this.placeId = placeId;
    }

    /**
     * retrieves the venue details from google using its saved place id
     */
    async loadDetails() {
        console.log(this.placeId);
        const details = await GoogleMapsAPI.getVenueById(this.placeId);

        this.name = details.name;
        this.address = details.address;
        this.latitude = details.lat;
        this.longitude = details.long;
    }
}

export { Venue };