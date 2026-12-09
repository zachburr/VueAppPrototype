<script>
export default {
  name: "ConcertPhotoCollection",
  data(){
    return {
      editing: false,
      editPhotos: [],
    }
  },
  props: {
    photos: {type: Array, required: true},
    isSampleData: { type: Boolean, default: false },
  },
  emits: ["save", "request-access"],
  methods: {
    startEditing(){
      //sample data check
      if (this.isSampleData) {
        this.$emit('request-access');
        return;
      }
      this.editPhotos = [...this.photos]
      this.editing = true;
    },
    addPhoto(){
      this.editPhotos.push('');
    },
    removePhoto(index){
      this.editPhotos.splice(index, 1)
    },
    savePhotosEdit(){
      this.$emit('save', [...this.editPhotos]);
      this.editing = false;
    },
  },
}
</script>

<template>
  <div v-if="!editing">
    <div class="row" >
      <div class="col-6 col-md-2 py-1"
           v-for="photo in photos"
           :key="photo">
        <img class="concert-photo" :src="photo" alt="Concert Photo">
      </div>
    </div>
    <div class="pt-4">
      <button type="button" class="btn btn-outline-primary "
              @click="startEditing">
        Edit
      </button>
    </div>
  </div>
  <div v-else>
    <div class="row">
      <div class="col-6 col-md-2 py-1" v-for="(photo, index) in editPhotos" :key="index">
        <img class="manage-photo" :src="photo" alt="">
        <input
            type="url"
            class="form-control mt-2"
            v-model="editPhotos[index]"
            placeholder="Paste image link">
        <button class="btn btn-outline-danger btn-sm w-100 mt-2" @click="removePhoto(photo)">
          Remove
        </button>
      </div>
      <div class="col-6 col-md-2 pt-2">
        <button type="button" class="btn btn-outline-primary w-100" @click="addPhoto">
          <i class="bi bi-plus-lg"></i>
          Add a Photo
        </button>
      </div>
    </div>
    <div class="row">
      <div class="col-6 col-md-2 pt-2">
        <button type="button" class="btn btn-primary w-100" @click="savePhotosEdit">
          Confirm Photos
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.manage-photo {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 8px;
}
.concert-photo {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 12px;
}
</style>