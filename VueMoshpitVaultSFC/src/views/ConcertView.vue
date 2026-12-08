<script>
import AddConcertModal from "@/components/AddConcertModal.vue";
import ConcertCard from "@/components/ConcertCard.vue";

export default {
  name: "ConcertView",
  components: {ConcertCard, AddConcertModal},
  props: {
    artists: { type: Array, required: true },
    artistCollection: { type: Object, required: true },
    isSampleData: { type: Boolean, default: false },
    isSignedIn: { type: Boolean, default: false },
    userCollection: { type: Object, required: true },
    newConcertId: { type: String, default: null },
  },
  emits: [
    'add-concert',
    'delete-concert',
    'edit-concert',
    'save-setlist',
    'save-photos',
    'save-videos',
    'save-info',
    'save-rating',
      'request-access'
  ]
}
</script>

<template>
  <div>
    <!--My Concerts Section-->
    <section>
      <div class="container-fluid">
        <div class="row align-items-center">
          <div class="col-12 col-md-7">
            <h2>My Concerts</h2>
          <!--only shows dropdown for items in user collection-->
            <add-concert-modal
                v-if="isSignedIn"
                :artists="userCollection.artists"
                @add-concert="concert => $emit('add-concert', concert)"
                :artist-collection="userCollection">
            </add-concert-modal>
            <button v-else
                    type="button"
                    class="btn btn-primary mt-3"
                    @click="$emit('request-access')">
              <i class="bi bi-plus-lg me-2"></i>
              Add a new concert
            </button>
          </div>
        </div>
      </div>
    </section>
    <!--Concert Cards-->
    <concert-card
        :artists="artists"
        :artistCollection="artistCollection"
        :is-sample-data="isSampleData"
        :new-concert-id="newConcertId"
        @delete-concert="concert => $emit('delete-concert', concert)"
        @edit-concert="(concert, edited) => $emit('edit-concert', concert, edited)"
        @save-setlist="(concert, setlist) => $emit('save-setlist', concert, setlist)"
        @save-photos="(concert, photos) => $emit('save-photos', concert, photos)"
        @save-videos="(concert, videos) => $emit('save-videos', concert, videos)"
        @save-info="(concert, info) => $emit('save-info', concert, info)"
        @save-rating="(concert, rating) => $emit('save-rating', concert, rating)"
        @request-access="$emit('request-access')"
        @animation-complete="$emit('animation-complete', $event)"
    >
    </concert-card>
  </div>
</template>

<style scoped>

</style>