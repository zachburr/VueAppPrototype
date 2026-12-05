<script>
import GoogleMapsAPI from "@/API/GoogleMapsAPI.js";

export default {
  name: "VenueSearch",
  emits: ["select-venue"],
  methods: {
    async selectVenue(event) {
      const venue = await GoogleMapsAPI.getVenueDetails(event.placePrediction);

      this.$emit('select-venue', venue);
    },
  },

  async mounted() {
    const autocomplete = await GoogleMapsAPI.createAutocomplete();

    this.$refs.venueSearch.appendChild(autocomplete);

    autocomplete.addEventListener('gmp-select', this.selectVenue);
  }
}

</script>

<template>
  <div class="autoComplete" ref="venueSearch"></div>
</template>

<style lang="scss" scoped>

</style>