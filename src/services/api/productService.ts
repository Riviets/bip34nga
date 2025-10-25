import api from "./api";

export const productService = {
  async getAll() {
    const response = await api.get("/product");
    return response.data;
  },
};
