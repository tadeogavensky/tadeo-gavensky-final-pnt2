<template>
  <nav class="navbar navbar-expand-sm bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand">Final</a>

      <div class="collapse navbar-collapse" id="navbarNav">
        <RouterLink
          v-for="ruta in rutas"
          :key="ruta.path"
          :to="ruta.path"
          class="nav-link mx-2"
          >{{ ruta.nombre }}</RouterLink
        >
      </div>
    </div>
  </nav>
</template>
<script>
import { RouterLink } from "vue-router";

export default {
  name: "Navbar",
  components: {
    RouterLink,
  },
  data() {
    return {
      rutas: [
        { nombre: "Conversor", path: "/" },
        { nombre: "Respuestas", path: "/respuestas" },
      ],
    };
  },
};
</script>
