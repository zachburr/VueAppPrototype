<script>
import ArtistCard from "@/components/ArtistCard.vue";

export default {
  name: "ArtistList",
  components: {ArtistCard},
  data(){
    return {
      keyword: '',
    }
  },
  props: {
    artists: { type: Array, required: true },
    artistCollection: { type: Object, required: true },
  },
  computed: {
    filteredArtists() {
      return this.artistCollection.filterArtists(this.keyword);
    }
  }
}
</script>

<template>
  <div class="artist-list mx-4">
    <div class="row align-items-center my-4">
      <div class="col-12 col-md-6">
        <label for="artistSearch" class="visually-hidden">Search Artists</label>
        <input
            type="search"
            id="artistSearch"
            class="form-control"
            placeholder="Search Artists"
            v-model="keyword">
      </div>
    </div>


    <ArtistCard
        v-for="artist in filteredArtists"
        :key="artist.id"
        :artist="artist" />
  </div>
</template>

<style scoped>
.artist-list {
  padding-top: 10px;
}
</style>