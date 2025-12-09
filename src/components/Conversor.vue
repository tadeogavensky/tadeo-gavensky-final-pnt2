<template>
  <div class="card">
    <div class="card-header">
      <h3 class="m-0 text-white">Conversor pesos a dólar oficial</h3>
    </div>
    <div class="card-body">
      <form>
        <div class="form-group mb-4">
          <label for="monto">Ingresar monto</label>
          <div class="input-group">
            <div class="input-group-prepend">
              <span class="input-group-text">$</span>
            </div>
            <input
              type="number"
              class="form-control"
              id="monto"
              placeholder="1000"
              v-model="monto"
            />
            <div class="input-group-append">
              <span class="input-group-text">.00</span>
            </div>
          </div>
        </div>

        <div class="form-group mb-4">
          <label for="valor">Valor del dólar</label>
          <div class="input-group">
            <div class="input-group-prepend">
              <span class="input-group-text">$</span>
            </div>
            <input
              type="number"
              class="form-control"
              id="valor"
              placeholder="1000"
              v-model="valorDolar"
              :disabled="actualizacionAutomatica"
            />
            <div class="input-group-append">
              <span class="input-group-text">.00</span>
            </div>
          </div>
        </div>
        <div class="form-check mb-4">
          <input
            type="checkbox"
            class="form-check-input"
            id="actualizacion"
            v-model="actualizacionAutomatica"
            @change="toggleActualizacionAutomatica"
          />
          <label class="form-check-label" for="actualizacion"
            >Actualización automática</label
          >
          {{ actualizacionAutomatica ? ultimaActualizacion : "" }}
        </div>
      </form>

      <h3>Valor convertido: USD {{ getValorDolar }}</h3>
    </div>
  </div>
</template>
<script>
import monedaService from "../services/monedaService";

export default {
  name: "Conversor",
  data() {
    return {
      service: monedaService,
      monto: 0,
      valorDolar: 0,
      actualizacionAutomatica: false,
      ultimaActualizacion: null,
      intervalo: null,
    };
  },

  methods: {
    async obtenerCotizacion() {
      try {
        const valorDolarOficialVenta =
          await this.service.getValorDolarOficialVenta();
        this.valorDolar = valorDolarOficialVenta;
        this.ultimaActualizacion = new Date().toLocaleString();
      } catch (error) {
        console.error(error);
      }
    },

    toggleActualizacionAutomatica() {
      if (this.actualizacionAutomatica) {
        this.comenzarActualizacion();
      } else {
        this.detenerActualizacion();
      }
    },

    comenzarActualizacion() {
      if (this.intervalo) return;

      this.obtenerCotizacion();

      this.intervalo = setInterval(() => {
        this.obtenerCotizacion();
      }, 2000);
    },

    detenerActualizacion() {
      clearInterval(this.intervalo);
      this.intervalo = null;
    },
  },

  computed: {
    getValorDolar() {
      return this.valorDolar > 0
        ? (this.monto / this.valorDolar).toFixed(2)
        : 0;
    },
  },

  beforeUnmount() {
    this.detenerActualizacion();
  },
};
</script>
<style scoped>
.card-header {
  background-color: darkgreen;
}
</style>
