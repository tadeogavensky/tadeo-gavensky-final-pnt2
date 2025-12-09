import { createRouter, createWebHistory } from "vue-router";
import Conversor from "./components/Conversor.vue";
import Respuestas from "./components/Respuestas.vue";

const routes = [
  {
    path: "/",
    name: "Conversor",
    component: Conversor,
  },
  {
    path: "/respuestas",
    name: "Respuestas",
    component: Respuestas,
  },
];

export const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default routes;
