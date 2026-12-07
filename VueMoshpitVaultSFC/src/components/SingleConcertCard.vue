<script>
import StarRating from "@/components/StarRating.vue";
import ConcertTabButton from "@/components/ConcertTabButton.vue";
import EditConcertModal from "@/components/EditConcertModal.vue";
import ConcertInfo from "@/components/ConcertInfo.vue";
import ConcertVideoCollection from "@/components/ConcertVideoCollection.vue";
import ConcertPhotoCollection from "@/components/ConcertPhotoCollection.vue";
import ConcertSetlist from "@/components/ConcertSetlist.vue";
import ConcertTab from "@/components/ConcertTab.vue";

export default {
  name: "SingleConcertCard",
  data(){
    return{
    }
  },
  components: {
    ConcertTab,
    ConcertSetlist,
    ConcertPhotoCollection,
    ConcertVideoCollection,
    ConcertInfo,
    EditConcertModal,
    ConcertTabButton,
    StarRating
  },
  props: {
    concert: { type: Object, required: true },
    artists: { type: Array, required: true },
    artistCollection: {type: Object, required: true },
    isSampleData: { type: Boolean, default: false },
  },
  emits: ["request-access", "save-rating", "delete-concert", "edit-concert", "save-setlist", "save-photos", "save-videos", "save-info"],
}
</script>

<template>
  <div class="card concert-card my-3">
    <div class="row gx-0">
      <div class="col-12 col-md-3 d-none d-md-block">
        <img
            :src="concert.photos[0] || '/img/PlaceholderBandPic.png'"
            class="concert-card-photo img-fluid rounded-start"
            alt="Concert Photo"
        >
      </div>
      <div class="col-12 col-md-9">
        <div class="card-body concert-card">
          <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
            <!--Card header-->
            <div>
              <h4 class="concert-title mb-0">
                {{ concert.artist.name }} - {{ concert.formattedDate() }}
              </h4>
              <p class="concert-venue mt-2">
                {{ concert.venue.name }}
              </p>
            </div>
            <!--Stars and edit button-->
            <div class="d-flex flex-column align-items-md-end gap-3">
              <star-rating
                  :concert="concert"
                  :is-sample-data="isSampleData"
                  @request-access="$emit('request-access')"
                  @save="rating => $emit('save-rating', concert, rating)">
              </star-rating>
              <edit-concert-modal
                  v-if="!isSampleData"
                  :concert="concert"
                  :artists="artists"
                  :artist-collection="artistCollection"
                  @delete-concert="$emit('delete-concert', concert)"
                  @edit-concert="editedConcert => $emit('edit-concert', concert, editedConcert)">

              </edit-concert-modal>
              <button v-else
                      type="button"
                      class="btn btn-primary mt-3"
                      @click="$emit('request-access')">
                <i class="bi bi-pencil-square"></i>
                Edit Concert
              </button>
            </div>
          </div>
          <!--Card button tabs-->
          <div class="row g-2 mt-3">
            <!--Songs Button tab-->
            <ConcertTabButton title="Songs" :item-id="concert.id" tab="songs">
              <span class="badge text-bg-secondary">{{ concert.setlist.length }}</span>
            </ConcertTabButton>
            <!--Photos Button tab-->
            <ConcertTabButton title="Photos" :item-id="concert.id" tab="photos">
              <span class="badge text-bg-secondary">{{ concert.photos.length }}</span>
            </ConcertTabButton>
            <!--Videos Button tab-->
            <ConcertTabButton title="Videos" :item-id="concert.id" tab="videos">
              <span class="badge text-bg-secondary">{{ concert.videos.length }}</span>
            </ConcertTabButton>
            <!--Info Button tab-->
            <ConcertTabButton title="Info" :item-id="concert.id" tab="info"></ConcertTabButton>
          </div>
        </div>
      </div>
      <!--Tab Details-->
      <div class="px-3" :id="'concertDetails' + concert.id">
        <!--Setlist Tab-->
        <concert-tab title="Setlist" :concert-id="concert.id" tab="songs">
          <concert-setlist :songs="concert.setlist"
                           :is-sample-data="isSampleData"
                           @request-access="$emit('request-access')"
                           @save="setlist => $emit('save-setlist', concert, setlist)"></concert-setlist>
        </concert-tab>
        <!--Images Tab-->
        <concert-tab title="Photos" :concert-id="concert.id" tab="photos">
          <concert-photo-collection :photos="concert.photos"
                                    :is-sample-data="isSampleData"
                                    @request-access="$emit('request-access')"
                                    @save="photos => $emit('save-photos', concert, photos)"></concert-photo-collection>
        </concert-tab>
        <!--Video Tab-->
        <concert-tab title="Videos" :concert-id="concert.id" tab="videos">
          <concert-video-collection :videos="concert.videos"
                                    :is-sample-data="isSampleData"
                                    @request-access="$emit('request-access')"
                                    @save="videos => $emit('save-videos', concert, videos)"></concert-video-collection>
        </concert-tab>
        <!--Info Tab-->
        <concert-tab title="Info" :concert-id="concert.id" tab="info">
          <concert-info :is-sample-data="isSampleData"
                        @request-access="$emit('request-access')"
                        :ticket-price="concert.ticketPrice"
                        :seat="concert.seat"
                        :attended-with="concert.attendedWith"
                        :notes="concert.notes"
                        @save="info => $emit('save-info', concert, info)"></concert-info>
        </concert-tab>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.concert-card{
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  .concert-card-photo {
    width: 100%;
    height: 0;
    min-height: 100%;
    object-fit: cover;
  }
}
.concert-card:hover{
  box-shadow: 0 0 15px rgba(137, 0, 255, 0.4);
}
</style>