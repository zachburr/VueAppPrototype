<script>
import ArtistList from "@/components/ArtistList.vue";
export default {
  name: "ArtistView",
  components: {ArtistList},
  props: {
    artists: { type: Array, required: true },
    artistCollection: { type: Object, required: true },
  },
}
</script>

<template>
  <div>
    <div class="container-fluid">
      <div class="row align-items-center">
        <div class="col-12">
          <h2>My Artists</h2>
        </div>
      </div>
    </div>

    <ArtistList
        :artists="artists"
        :artist-collection="artistCollection" />
  </div>
</template>

<style scoped>

</style>