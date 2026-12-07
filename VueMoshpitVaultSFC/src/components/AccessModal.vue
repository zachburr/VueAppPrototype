<script>
import BsModal from "@/components/BsModal.vue";

export default {
  name: "AccessModal",
  components: {
    BsModal
  },
  props: {
    currentUser: {type: Object, default: null}
  },
  emits: ["login"],
  methods: {
    open() {
      this.$refs.modal.open();
    },
    close() {
      this.$refs.modal.close();
    }
  }
}
</script>

<template>
  <BsModal title="Moshpit Vault" ref="modal">
    <p v-if="!currentUser">
      Sign in to start tracking your own concerts!
    </p>
    <p v-else>
      Add your first concert to start interacting with your own data!
    </p>

    <template #footer>
      <button type="button"
              class="btn btn-secondary"
              data-bs-dismiss="modal">
        Close
      </button>

      <button v-if="!currentUser"
              type="button"
              class="btn btn-primary"
              @click="$emit('login'); close()">
        Sign in with Google
      </button>
    </template>
  </BsModal>
</template>

<style scoped>

</style>