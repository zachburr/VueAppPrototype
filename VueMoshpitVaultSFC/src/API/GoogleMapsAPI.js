import { setOptions, importLibrary } from '@googlemaps/js-api-loader';

export default class GoogleMapsAPI {
    static key = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

    /**
     * loads the Google Places library and creates an autocomplete element
     * @returns {Promise<PlaceAutocompleteElement>} the autocomplete element
     */
    static async createAutocomplete() {
        //loads the places library and retrieves the autocomplete class
        const { PlaceAutocompleteElement } = await importLibrary('places');

        //creates and returns the autocomplete element
        return new PlaceAutocompleteElement();
    }
    /**
     * retrieves the venue details from the selected place prediction
     * @param {PlacePrediction} prediction - the selected autocomplete result
     * @returns {Promise<Object>} the venue name, address and coordinates
     */
    static async getVenueDetails(prediction) {
        //converts the selected prediction into a Google Place object
        const place = prediction.toPlace();
        //requests the specific fields needed for the venue
        await place.fetchFields({
            fields: ['displayName', 'formattedAddress', 'location']
        });
        //converts the Google Place data into a plain JavaScript object
        return {
            name: place.displayName,
            address: place.formattedAddress,
            lat: place.location.lat(),
            long: place.location.lng()
        };
    }
}
//configures the Google Maps API using the API key
setOptions({
    key: GoogleMapsAPI.key
});