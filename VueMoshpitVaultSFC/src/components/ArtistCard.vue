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
        maintainAspectRatio: false,
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              precision: 0
            }
          },
          y: {
            ticks: {
              autoSkip: false,
              font: {
                size: 11
              }
            }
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
        maintainAspectRatio: false,
        scales: {
          x: {
            beginAtZero: true,
            ticks: {
              precision: 0
            }
          },
          y: {
            ticks: {
              autoSkip: false,
              font: {
                size: 11
              }
            }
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
              <div class="badge text-bg-primary rounded-pill w-100 p-2 fs-6 fw-normal">
                Songs
                <span class="badge text-bg-secondary">
                {{ artist.getUniqueSongCount() }}
            </span>
              </div>
            </div>

            <div class="col-6">
              <div class="badge text-bg-primary rounded-pill w-100 p-2 fs-6 fw-normal">
                Venues
                <span class="badge text-bg-secondary">
                {{ artist.getUniqueVenueCount() }}
            </span>
              </div>
            </div>
          </div>

          <div class="mt-auto pt-3">
          <ConcertTabButton class="w-100" title="Toggle Artist Details" :item-id="artist.id" tab="Artist"></ConcertTabButton>
          </div>
        </div>
      </div>
      <!--Artist song and venue stats-->
      <div class="collapse m-3" :id="'ArtistCollapse' + artist.id">
        <div class="btn-group w-100 mb-3" role="tablist">
          <button type="button"
                  class="btn btn-outline-primary active"
                  data-bs-toggle="tab"
                  :data-bs-target="'#songStats' + artist.id">
            Song Stats
          </button>

          <button type="button"
                  class="btn btn-outline-primary"
                  data-bs-toggle="tab"
                  :data-bs-target="'#venueStats' + artist.id">
            Venue Stats
          </button>
        </div>
        <div class="tab-content">
          <div class="tab-pane fade show active"
               :id="'songStats' + artist.id">
            <!--song statistics-->
            <div class="setlist">
              <h4> Top Songs</h4>
              <div class="chart-container">
                <canvas ref="songChart"></canvas>
              </div>
              <div class="accordion mt-3 py-4" :id="'venueAccordion' + artist.id">
                <!--All songs-->
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            :data-bs-target="'#allSongs' + artist.id">
                      All Songs
                    </button>
                  </h2>
                  <div :id="'allSongs' + artist.id"
                       class="accordion-collapse collapse"
                       :data-bs-parent="'#songAccordion' + artist.id">
                    <div class="accordion-body">
                      <!--song content-->
                      <ul class="list-unstyled">
                        <li
                            v-for="(count, song) in artist.getIndividualSongCount()"
                            :key="song">
                          x{{ count }} {{ song }}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
          </div>
          </div>
          <div class="tab-pane fade"
               :id="'venueStats' + artist.id">

            <!--venue statistics-->
            <div class="setlist"><h4> Top Venues</h4>
              <div class="chart-container">
                <canvas ref="venueChart"></canvas>
              </div>
              <div class="accordion mt-3 py-4" :id="'venueAccordion' + artist.id">
                <!--all venues-->
                <div class="accordion-item">
                  <h2 class="accordion-header">
                    <button class="accordion-button collapsed"
                            type="button"
                            data-bs-toggle="collapse"
                            :data-bs-target="'#allVenues' + artist.id">
                      All Venues
                    </button>
                  </h2>

                  <div :id="'allVenues' + artist.id"
                       class="accordion-collapse collapse"
                       :data-bs-parent="'#venueAccordion' + artist.id">
                    <div class="accordion-body">
                      <!--venue content-->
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
              </div>
          </div>
          </div>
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
.chart-container {
  position: relative;
  height: 300px;
}
</style>