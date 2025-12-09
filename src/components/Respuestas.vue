<template>
  <div class="table-responsive">
    <table class="table table-bordered table-striped">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Pregunta</th>
          <th scope="col">Respuestas</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="respuesta in respuestas" :key="respuesta.numero">
          <th scope="row">{{ respuesta.numero }}</th>
          <td class="text-start">{{ respuesta.pregunta }}</td>
          <td>
            {{ respuesta.respuestas.join(", ") }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script>
export default {
  name: "Respuestas",
  data() {
    return {
      respuestas: [
        {
          numero: 1,
          pregunta:
            "Cual es la forma correcta de registrar el evento de click en VueJS?",
          respuestas: ["C", "F"],
        },
        {
          numero: 2,
          pregunta: "npm create vue@latest se utiliza para:",
          respuestas: ["B"],
        },
        {
          numero: 3,
          pregunta: "El modificador trim recorta...",
          respuestas: ["A", "B", "C"],
        },
        {
          numero: 4,
          pregunta:
            "La propiedad routes en la definición del router de Vue.js tiene como función:",
          respuestas: ["A"],
        },
        {
          numero: 5,
          pregunta: "Las actions en Pinia contienen...",
          respuestas: ["B"],
        },
      ],
    };
  },
};
</script>
