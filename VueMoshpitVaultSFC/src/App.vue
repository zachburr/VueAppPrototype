<script>

import ConcertCard from "@/components/ConcertCard.vue";
import AddConcertModal from "@/components/AddConcertModal.vue";
import editConcertModal from "@/components/EditConcertModal.vue";
import BsModal from "@/components/BsModal.vue";
import BasicConcertCard from "@/components/BasicConcertCard.vue";
import ConcertListWidget from "@/components/ConcertListWidget.vue";
import {Artist} from "@/models/Artist.js";
import {Concert} from "@/models/Concert.js";
import {ArtistCollection} from "@/models/ArtistCollection.js";
import {Venue} from "@/models/Venue.js";
import { signInWithGoogle, signOutUser } from "@/firebase/AuthService.js";
import { auth } from "@/firebase/firebase.js";
import { onAuthStateChanged } from "firebase/auth";
import AccessModal from "@/components/AccessModal.vue";

export default {
  components: {
    ConcertCard,
    AddConcertModal,
    editConcertModal,
    BsModal,
    BasicConcertCard,
    ConcertListWidget,
    AccessModal,
  },
  // data for the app
  data: function (){

    let sampleA = new Artist('Sample Artist')
    sampleA.concertCollection.addConcert(
        new Concert(
            "2026-07-30",
            new Venue(
                "Sample Venue",
                "Milwaukee, WI",
                43.0389,
                -87.9065
            ),
            5,
            [
              "Song 1",
              "Song 2",
              "Song 3",
              "Song 4",
              "Song 5",
              "Song 6"
            ],
            [
                "/img/PlaceholderBandPic.png",
            ],
            [
              "https://www.youtube.com/embed/-YS6oWqnSNQ"
            ],
            100,
            "Seat",
            "Attended with",
            "Concert notes"
        ));
    return{
      newConcertId: null,
      currentUser: null,
      artistCollection: new ArtistCollection(),
      sampleCollection: new ArtistCollection([sampleA]),
    }
  },
  // methods: usually "events" triggered by v-on:
  methods: {
    // concert methods
    async removeConcert(concert) {
      //gets the artist that owns the concert
      const artist = concert.artist;
      //waits for the concert to be deleted from firestore
      await artist.concertCollection.deleteConcert(this.artistCollection.uid, concert);
      //removes the artist if they no longer have any concerts
      await this.artistCollection.removeEmptyArtist(artist);
    },
    async addConcert(concert) {
      this.newConcertId = await this.artistCollection.addConcertToArtist(concert);
    },
    async saveConcertEdit(concert, editedConcert) {
      //updates the concert's date and venue
      concert.updateConcert(editedConcert);
      //checks if the concert's artist has changed
      if (concert.artist.name !== editedConcert.artist) {
        //moves the updated concert to the selected artist
        await this.artistCollection.changeConcertArtist(concert, editedConcert.artist);
      } else {
        //saves the updated concert under its existing artist
        await concert.artist.concertCollection.saveChanges(this.artistCollection.uid, concert);
      }
    },
    async saveSetlist(concert, setlist) {
      concert.updateSetlist(setlist);
      await concert.artist.concertCollection.saveChanges(this.artistCollection.uid, concert);
    },

    async savePhotos(concert, photos) {
      concert.updatePhotos(photos);
      await concert.artist.concertCollection.saveChanges(this.artistCollection.uid, concert);
    },

    async saveVideos(concert, videos) {
      concert.updateVideos(videos);
      await concert.artist.concertCollection.saveChanges(this.artistCollection.uid, concert);
    },

    async saveInfo(concert, info) {
      concert.updateInfo(info);
      await concert.artist.concertCollection.saveChanges(this.artistCollection.uid, concert);
    },
    async saveRating(concert, rating) {
      //updates the concert's rating locally
      concert.updateRating(rating);

      //saves the updated concert to firestore
      await concert.artist.concertCollection.saveChanges(this.artistCollection.uid, concert);
    },
    async login() {
      try {
        //waits for Google authentication to complete
        const user = await signInWithGoogle();
        console.log(user);
      } catch (error) {
        //logs any errors that occur during sign in
        console.error(error);
      }
    },
    async logout() {
      try {
        //waits for the sign out process to complete
        await signOutUser();
      } catch (error) {
        //logs any errors that occur during sign out
        console.error(error);
      }
    },
    //opens the access modal when a restricted action is attempted
    openAccessModal() {
      console.log('access requested');
      this.$refs.accessModal.open();
    },
    clearAnimation(concertId) {
      if (this.newConcertId === concertId) {
        this.newConcertId = null;
      }
    },

  },
  computed: {
    //determines whether to display sample data or the user's saved concert data
    displayCollection() {
      if (!this.currentUser || this.artistCollection.artists.length === 0) {
        return this.sampleCollection;
      }

      return this.artistCollection;
    },
    isSampleData() {
      return this.displayCollection === this.sampleCollection;
    },
  },

  //mounted:  called after the instance has been mounted,
  mounted: function () {

//listens for changes to the user's authentication state
    onAuthStateChanged(auth, (user) => {
      //stores the currently authenticated user
      this.currentUser = user;
      //stops the existing artist listener
      this.artistCollection.stopListening();
      //clears the existing artist data
      this.artistCollection.artists.splice(0);
      //assigns the user's uid or null if signed out
      this.artistCollection.uid = user ? user.uid : null;
      //starts listening for the authenticated user's artists
      if (user) {
        this.artistCollection.startListening();
      }
    });

    // if (localStorage.getItem('concerts')){
    //   this.concerts = JSON.parse(localStorage.getItem('concerts'))
    // }
  },

  // watch:   calls the function if the value changes
  // https://travishorn.com/add-localstorage-to-your-vue-app-in-2-lines-of-code-56eb2c9f371b
  watch: {
    // concerts : {
    //   handler: function () {
    //     localStorage.setItem('concerts', JSON.stringify(this.concerts))
    //   },
    //   deep: true, //also watch objects inside array
    // },


  },

}
</script>

<template>
  <body data-bs-theme="dark" id="app">
  <!--Page header-->
  <header class="">
    <nav class="navbar navbar-expand-xl">
      <div class="container-lg">
        <!--page title-->
        <div class="navbar-brand d-flex align-items-center logo mb-0">
          <img class="img-fluid" src="/img/MoshpitVault.png"
               alt="Concert Log Logo">
          <h1 class="text-white ps-2 ps-md-4 text-nowrap">
            Moshpit Vault
          </h1>
        </div>
        <button class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#mainNavbar"
                aria-controls="mainNavbar"
                aria-expanded="false"
                aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <!--authentication-->
        <!--if there is no current user show the login button if there is show the user and log out-->
        <div class="collapse navbar-collapse" id="mainNavbar">
          <!--page tabs-->
          <ul class="navbar-nav nav-pills mx-xl-auto" id="pills-tab" role="tablist">
            <li class="nav-item" role="presentation">
              <RouterLink to="/" class="nav-link" exact-active-class="active">
                Home
              </RouterLink>
            </li>
            <li class="nav-item" role="presentation">
              <RouterLink to="/concerts" class="nav-link" exact-active-class="active">
                All Concerts
                <span class="badge text-bg-secondary">{{ }}</span>
              </RouterLink>
            </li>
            <li class="nav-item" role="presentation">
              <RouterLink to="/artists" class="nav-link" exact-active-class="active">
                Artists
                <span class="badge text-bg-secondary">{{ }}</span>
              </RouterLink>
            </li>
          </ul>
          <div class="d-flex align-items-center justify-content-center justify-content-xl-end flex-shrink-0 ms-xl-4 mt-3 mt-xl-0">
            <button v-if="!currentUser" class="btn btn-primary" @click="login">
              Sign in with Google
            </button>

            <span v-else class="text-white">
              <img v-if="currentUser.photoURL"
                   :src="currentUser.photoURL"
                   alt="Profile picture"
                   class="rounded-circle me-2"
                   width="30"
                   height="30">
            {{ currentUser.displayName }}
            <button class="btn btn-primary ms-3" @click="logout">
              Sign Out
            </button>
          </span>
          </div>
      </div>
      </div>
    </nav>
  </header>
  <div class="picture-background">
    <main class="container-lg py-4 px-0 px-md-4">
      <div >
        <div>
          <!--Page tabs-->
          <div class="tab-content" id="pills-tabContent">
            <!--Home tab-->
            <!--All concerts tab-->
            <!--Artists tab-->
            <RouterView v-slot="{ Component }">
              <Transition name="fade" mode="out-in">
                <component
                    :is="Component"
                    :artists="displayCollection.artists"
                    :artist-collection="displayCollection"
                    :is-sample-data="isSampleData"
                    :is-signed-in="!!currentUser"
                    :user-collection="artistCollection"
                    :new-concert-id="newConcertId"
                    @add-concert="addConcert"
                    @delete-concert="removeConcert"
                    @edit-concert="saveConcertEdit"
                    @save-setlist="saveSetlist"
                    @save-photos="savePhotos"
                    @save-videos="saveVideos"
                    @save-info="saveInfo"
                    @save-rating="saveRating"
                    @request-access="openAccessModal"
                    @animation-complete="clearAnimation"
                />
              </Transition>
            </RouterView>
          </div>
        </div>
      </div>
    </main>
  </div>
  <footer class="py-4">
    <div class="container">
      <h6 class="mb-1 text-white">Moshpit Vault</h6>

      <div class="row g-4">
        <div class="col-12 col-md-4">
          <h6 class="text-white">Important Links</h6>
          <div class="d-flex flex-column gap-2">
            <a href="">Home</a>
            <a href="">Concerts</a>
            <a href="">Artists</a>
          </div>
        </div>

        <div class="col-12 col-md-4">
          <h6 class="text-white">Helpful Links</h6>
          <div class="d-flex flex-column gap-2">
            <a href="">Spotify</a>
            <a href="">Google Maps</a>
            <a href="">Music News</a>
          </div>
        </div>

        <div class="col-12 col-md-4">
          <h6 class="text-white">More</h6>
          <div class="d-flex flex-column gap-2">
            <a href="">About Concert Log</a>
            <a href="">Contact</a>
            <a href="">Privacy</a>
          </div>
        </div>
      </div>
    </div>
  </footer>
  <AccessModal
      ref="accessModal"
      :current-user="currentUser"
      @login="login">
  </AccessModal>
  </body>
</template>

<style lang="scss" scoped>
@import "@/scss/variables";
header {
  border-bottom: 1px solid $primary;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 1);

  .logo {
    img {
      width: 75px;
      height: auto;
    }
  }
  ul {
    justify-content: center;

  }
  nav{
    padding-bottom: 5px;
  }
  .nav-pills {
    gap: 0.5rem;

    .nav-link {
      border-radius: 999px;
      padding: 0.5rem 1rem;
      min-width: 110px;
      text-align: center;

      &:hover {
        background-color: #ffffff;
        color:$primary;
      }

    }
  }
}
main {
  background-color: var(--bs-body-bg);
  margin: 4rem auto;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 1);
}
.picture-background {
  background-image: url("./img/concertCrowd.jpg");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  padding-block: 1rem;
}


footer{
  border-top: 1px solid $primary;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 1);
}
//router transition
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
