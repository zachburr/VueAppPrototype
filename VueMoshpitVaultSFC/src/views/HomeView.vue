<script>
import ConcertListWidget from "@/components/ConcertListWidget.vue";
import BasicConcertCard from "@/components/BasicConcertCard.vue";
import ConcertMap from "@/components/ConcertMap.vue";

export default {
  name: "HomeView",
  components: {BasicConcertCard, ConcertListWidget, ConcertMap},
  props: {
    artistCollection: { type: Object, required: true },
    isSampleData: { type: Boolean, default: false },
  },
  emits: ['save-rating']
}
</script>

<template>
  <div>
    <!--Concert stats-->
  <section>
    <div class="container-fluid"><h2>Concert Dashboard</h2></div>
  </section>
  <!--Upcoming and Past concerts-->
  <section>
    <div class="row g-4 mx-2">
      <!--Upcoming concerts-->
      <!-- v-slot allows access to the computed "upcomingConcerts" to use in the slotted basic-concert-card-->
      <Concert-List-Widget title="Upcoming Concerts"
                           :artist-collection="artistCollection"
                           v-slot="{upcomingConcerts}">
        <basic-concert-card v-for="concert in upcomingConcerts"
                            :concert="concert"
                            :key="concert.id">
        </basic-concert-card>
      </Concert-List-Widget>


      <!--Past Concerts-->
      <concert-list-widget title="Past Concerts"
                           :artist-collection="artistCollection"
                           v-slot="{pastConcerts}">
        <basic-concert-card v-for="concert in pastConcerts" :concert="concert"
                            :key="concert.id"
                            :is-sample-data="isSampleData"
                            @request-access="$emit('request-access')"
                            @save-rating="(concert, rating) => $emit('save-rating', concert, rating)"></basic-concert-card>
      </concert-list-widget>
    </div>
  </section>
  <!--Venue Map-->
  <section>
    <div class="row mx-2">
      <h3>Your Visited Venues</h3>
      <ConcertMap :artist-collection="artistCollection"></ConcertMap>
    </div>
  </section>
  </div>
</template>

<style scoped>

</style>