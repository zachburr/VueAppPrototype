<script>
import SingleConcertCard from "@/components/SingleConcertCard.vue";
import artistView from "@/views/ArtistView.vue";

export default {
  name: "ConcertCard",
  components: {
    SingleConcertCard,
  },
  data: function(){
    return {
      keyword: '',
      sortBy: 'date',
      showUpcoming: false
    }
  },
  props: {
    artists: {type: Array, required: true },
    artistCollection: {type: Object, required: true },
    isSampleData: { type: Boolean, default: false },
    newConcertId: { type: String, default: null },
  },
  emits: ["save-setlist", "save-photos", "save-videos", "save-info", "edit-concert", "delete-concert", "save-rating", "request-access"],
  computed: {
    filteredConcerts() {
        //filtering for search
      const filtered = this.artistCollection.filterConcerts(this.keyword, this.artistCollection.allPastConcerts());
        //sorting for dropdown
        if (!this.sortBy) return filtered;
        //reversed comparison for date, allows it to show concerts in correct order
        if (this.sortBy === 'date') {
          return filtered.sort((a,b) => b[this.sortBy].localeCompare(a[this.sortBy]));
        }
        if (this.sortBy === 'artist') {
          return filtered.sort((a,b) => a.artist.name.localeCompare(b.artist.name));
        }
        return filtered.sort((a,b) => a.venue.name.localeCompare(b.venue.name));
      },
    upcomingConcerts() {
      return this.artistCollection.filterConcerts(this.keyword, this.artistCollection.allUpcomingConcerts());
    },
  },
}
</script>

<template>
  <div class="concert-list mx-4">
    <div class="row align-items-center my-4">
      <div class="col-12 col-md-6">
        <label for="concertSearch" class="visually-hidden">Search Concerts</label>
        <input
            type="search"
            id="concertSearch"
            class="form-control"
            placeholder="Search Concerts"
            v-model="keyword">
      </div>
      <div class="col-12 col-md-3 mt-3 mt-md-0">
        <div class="form-check form-switch mb-0">
          <div class="form-check form-switch">
            <input
                id="showUpcoming"
                v-model="showUpcoming"
                class="form-check-input"
                type="checkbox"
                role="switch">
            <label class="form-check-label" for="showUpcoming">
              Show upcoming concerts
            </label>
          </div>
        </div>
      </div>
      <div class="col-12 col-md-3 ms-md-auto mt-3 mt-md-0">
        <label for="concertSort" class="visually-hidden">Sort By</label>
        <select id="concertSort" class="form-select" v-model="sortBy">
          <option value="">Sort By</option>
          <option value="artist">Artist</option>
          <option value="date">Date</option>
          <option value="venue">Venue</option>
        </select>
      </div>
    </div>
    <TransitionGroup name="concert">
    <SingleConcertCard
        v-for="concert in filteredConcerts"
        :key="concert.id"
        :concert="concert"
        :artists="artists"
        :artist-collection="artistCollection"
        :is-sample-data="isSampleData"
        :class="{'animate__animated animate__fadeInRight': concert.id === newConcertId}"
        @delete-concert="concert => $emit('delete-concert', concert)"
        @edit-concert="(concert, edited) => $emit('edit-concert', concert, edited)"
        @save-setlist="(concert, setlist) => $emit('save-setlist', concert, setlist)"
        @save-photos="(concert, photos) => $emit('save-photos', concert, photos)"
        @save-videos="(concert, videos) => $emit('save-videos', concert, videos)"
        @save-info="(concert, info) => $emit('save-info', concert, info)"
        @save-rating="(concert, rating) => $emit('save-rating', concert, rating)"
        @request-access="$emit('request-access')"
        @animationend.self="$emit('animation-complete', concert.id)"
    />
    </TransitionGroup>

    <div v-if="showUpcoming">
      <h3>Upcoming Concerts</h3>
      <TransitionGroup name="concert">
      <SingleConcertCard
          v-for="concert in upcomingConcerts"
          :key="concert.id"
          :concert="concert"
          :artists="artists"
          :artist-collection="artistCollection"
          :is-sample-data="isSampleData"
          :class="{'animate__animated animate__fadeInRight': concert.id === newConcertId}"
          @delete-concert="concert => $emit('delete-concert', concert)"
          @edit-concert="(concert, edited) => $emit('edit-concert', concert, edited)"
          @save-setlist="(concert, setlist) => $emit('save-setlist', concert, setlist)"
          @save-photos="(concert, photos) => $emit('save-photos', concert, photos)"
          @save-videos="(concert, videos) => $emit('save-videos', concert, videos)"
          @save-info="(concert, info) => $emit('save-info', concert, info)"
          @save-rating="(concert, rating) => $emit('save-rating', concert, rating)"
          @request-access="$emit('request-access')"
          @animationend.self="$emit('animation-complete', concert.id)"
      />
      </TransitionGroup>
    </div>

  </div>
</template>

<style lang="scss" scoped>
.concert-list {
  padding-top: 10px;
}
//concert card transition
.concert-enter-active,
.concert-leave-active,
.concert-move {
  transition: all 1s ease;
}

.concert-enter-from,
.concert-leave-to {
  opacity: 0;
  transform: translateX(500px);
}
</style>