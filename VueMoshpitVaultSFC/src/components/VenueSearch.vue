<script>
import GoogleMapsAPI from "@/API/GoogleMapsAPI.js";

export default {
  name: "VenueSearch",
  data() {
    return {
      autocomplete: null
    }
  },
  props: {
    venueName: {type: String, default: ''}
  },
  emits: ["select-venue"],
  methods: {
    async selectVenue(event) {
      //retrieves the venue details from the selected place prediction
      const venue = await GoogleMapsAPI.getVenueDetails(event.placePrediction);
      //passes the selected venue to the parent component
      this.$emit('select-venue', venue);
    },
  },
  async mounted() {
    //creates the Google autocomplete search element
    this.autocomplete = await GoogleMapsAPI.createAutocomplete();
    //populates the search field with the existing venue name
    this.autocomplete.value = this.venueName;
    //adds the autocomplete element to the venue search container
    this.$refs.venueSearch.appendChild(this.autocomplete);
    //calls selectVenue when the user selects an autocomplete result
    this.autocomplete.addEventListener('gmp-select', this.selectVenue);
  },
  watch: {
    //watches for changes to the venue name and updates the prepopulated autocomplete field
    venueName(newName) {
      if (this.autocomplete) {
        this.autocomplete.value = newName;
      }
    }
  },
}

</script>

<template>
  <div class="autoComplete" ref="venueSearch"></div>
</template>

<style lang="scss" scoped>

</style>