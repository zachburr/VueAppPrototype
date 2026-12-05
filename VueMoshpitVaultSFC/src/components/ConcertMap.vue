<script>
import GoogleMapsAPI from "@/API/GoogleMapsAPI.js";

export default {
  name: "ConcertMap",
  props: {
    artistCollection: { type: Object, required: true },
  },

  async mounted() {
    //creates the map inside the referenced HTML element
    const map = await GoogleMapsAPI.createMap(this.$refs.map);
    //retrieves the venue objects from all past concerts
    const venues = this.artistCollection.getVenues();
    //loops through each venue to create a marker on the map
    for (const venue of venues) {
      //creates a marker using the venue's coordinates and name
      await GoogleMapsAPI.createMarker(
          map,
          { lat: venue.latitude, lng: venue.longitude },
          venue.name
      );
    }
  }
}
</script>

<template>
  <div ref="map" class="concert-map"></div>
</template>

<style scoped>
.concert-map {
  width: 100%;
  height: 400px;
}
</style>