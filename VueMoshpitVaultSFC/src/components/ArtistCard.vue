<script>
import artistView from "@/views/ArtistView.vue";
import ConcertTabButton from "@/components/ConcertTabButton.vue";

export default {
  name: "ArtistCard",
  data(){
    return {
      chart: null,

    }
  },
  components: {ConcertTabButton},
  computed: {
    artistView() {
      return artistView
    }
  },

  props: {
    artist: {type: Object, required: true},
  },

  mounted() {
    const topSongs = this.artist.getTopFiveSongs();
    const songCounts = this.artist.getIndividualSongCount();

    const songPlayCounts = topSongs.map(song => songCounts[song]);

    this.chart = new window.Chart(this.$refs.songChart, {
      type: 'bar',
      data: {
        labels: topSongs,
        datasets: [{
          label: 'Times Heard',
          data: songPlayCounts,
          backgroundColor: '#8900ff',
          borderColor: '#8900ff',
          borderWidth: 1
        }]
      },
      options: {
        indexAxis: 'y',
        scales: {
          x: {
            beginAtZero: true
          }
        }
      }
    });

    const topVenues = this.artist.getTopFiveVenues();
    const venueCounts = this.artist.getIndividualVenueCount();

    const venueVisitCounts = topVenues.map(venue => venueCounts[venue]);

    this.chart = new window.Chart(this.$refs.venueChart, {
      type: 'bar',
      data: {
        labels: topVenues,
        datasets: [{
          label: 'Times Heard',
          data: venueVisitCounts,
          backgroundColor: '#8900ff',
          borderColor: '#8900ff',
          borderWidth: 1
        }]
      },
      options: {
        indexAxis: 'y',
        scales: {
          x: {
            beginAtZero: true
          }
        }
      }
    });

  }

}

</script>

<template>
  <!--Artist card-->
    <div class="artistCard card my-3">
      <div class="row gx-0">
        <div class="col-md-4">
          <img
              :src="artist.concerts[0]?.photos[0] || '/img/PlaceholderBandPic.png'"
              class="artistCardPhoto img-fluid rounded-start"
              alt="Artist Photo"
          >

        </div>
        <div class="col-md-4 px-4">

          <h3 class="pt-2">{{ artist.name }}</h3>

          <div class="mt-4">
            <p class="mb-1">Most Seen Song: {{artist.getMostFrequentSong()}}</p>
            <p class="mb-1">Most Visited Venue: {{artist.getMostFrequentVenue()}}</p>
            <p class="mb-1">Last Seen: {{artist.lastSeen()}}</p>
          </div>

        </div>
        <div class="col-md-4 d-flex flex-column p-3">

          <div class="row g-2">
            <div class="col-6">
              <button class="btn btn-primary w-100">
                Songs <span class="badge text-bg-secondary">{{artist.getUniqueSongCount()}}</span>
              </button>
            </div>

            <div class="col-6">
              <button class="btn btn-primary w-100">
                Venues <span class="badge text-bg-secondary">{{artist.getUniqueVenueCount()}}</span>
              </button>
            </div>
          </div>

          <div class="mt-auto pt-3">
          <ConcertTabButton title="Toggle Artist Details" :item-id="artist.id" tab="Artist"></ConcertTabButton>
          </div>

        </div>
      </div>
      <!--Artist song and venue stats-->
      <div class="collapse m-4" :id="'ArtistCollapse' + artist.id">
        <div class="setlist">
          <h4>Songs</h4>
          <div>
            <canvas ref="songChart"></canvas>
          </div>
          <ul class="list-unstyled">
            <li
                v-for="(count, song) in artist.getIndividualSongCount()"
                :key="song">
              x{{ count }} {{ song }}
            </li>
          </ul>
          <h4>Venues</h4>
          <div>
            <canvas ref="venueChart"></canvas>
          </div>
          <ul class="list-unstyled">
            <li
                v-for="(count, venue) in artist.getIndividualVenueCount()"
                :key="venue">
              x{{ count }} {{ venue }}
            </li>
          </ul>
        </div>
      </div>
    </div>
</template>

<style scoped>
.artistCardPhoto {
  width: 100%;
  height: 200px;
  object-fit: cover;
}
</style>