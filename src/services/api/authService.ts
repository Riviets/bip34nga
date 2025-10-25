import api from "./api";

export interface LoginRequest {
  Email: string;
  Password: string;
}

export interface SignupRequest {
  Email: string;
  Name: string;
  Password: string;
  ConfirmPassword: string;
  ClientConfirmationUrl: string;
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

  signup: async (data: SignupRequest) => {
    try {
      const response = await api.post("/api/account/register", data);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};
