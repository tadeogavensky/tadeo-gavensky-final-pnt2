import axios from "axios";

class MonedaService {
  url = "https://api.bluelytics.com.ar/v2/latest";

  async getValorDolarOficialVenta() {
    const { data } = await axios.get(this.url);
    const valorDolarOficialVenta = data["oficial"].value_sell;
    return valorDolarOficialVenta;
  }
}

export default new MonedaService();
