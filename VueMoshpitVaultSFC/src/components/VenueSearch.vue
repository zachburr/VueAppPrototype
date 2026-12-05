<script>
import GoogleMapsAPI from "@/API/GoogleMapsAPI.js";

export default {
  name: "VenueSearch",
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
    const autocomplete = await GoogleMapsAPI.createAutocomplete();
    //adds the autocomplete element to the venue search container
    this.$refs.venueSearch.appendChild(autocomplete);
    //calls selectVenue when the user selects an autocomplete result
    autocomplete.addEventListener('gmp-select', this.selectVenue);
  }
}

</script>

<template>
  <div class="autoComplete" ref="venueSearch"></div>
</template>

<style lang="scss" scoped>

</style>