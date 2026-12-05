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
    /**
     * loads the Google Maps library and creates a map instance
     * @param element - the HTML element where the map will be displayed
     * @returns a promise that resolves to the newly created map instance
     */
    static async createMap(element) {
        //loads the maps library and retrieves the Map class
        const { Map } = await importLibrary('maps');
        //creates and returns a map
        return new Map(element, {
            center: { lat: 43.0389, lng: -87.9065 },
            zoom: 7,
            mapId: 'DEMO_MAP_ID'
        });
    }
    /**
     * creates a marker on the provided map
     * @param {Map} map - the map where the marker will be displayed
     * @param {Object} position - the latitude and longitude of the marker
     * @param {string} title - the name associated with the marker
     * @returns {Promise<AdvancedMarkerElement>} the newly created marker
     */
    static async createMarker(map, position, title) {
        //loads the marker library and retrieves the AdvancedMarkerElement class
        const { AdvancedMarkerElement } = await importLibrary('marker');
        //creates and returns a marker using the provided map, coordinates and title
        return new AdvancedMarkerElement({
            map: map,
            position: position,
            title: title
        });
    }
}
//configures the Google Maps API using the API key
setOptions({
    key: GoogleMapsAPI.key
});