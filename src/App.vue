<template>
  <Navbar />
  <div class="d-flex justify-content-center mt-5">
    <div class="w-50">
      <RouterView />
    </div>
  </div>
</template>
<script>
import { RouterView } from "vue-router";
import Navbar from "./components/Navbar.vue";

export default {
  name: "App",
  components: {
    RouterView,
    Navbar,
  },
};
</script>
