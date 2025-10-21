import api from "./api";

export interface LoginRequest {
  Email: string;
  Password: string;
}

export const authService = {
  login: async (credentials: LoginRequest) => {
    try {
      const response = await api.post("/api/account/login", credentials);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
