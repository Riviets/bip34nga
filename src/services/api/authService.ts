import api, { setAuthToken } from "./api";
import type {
  RegisterDto,
  LoginDto,
  ChangePasswordDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  LoginResponse,
  RegisterResponse,
  UserMe,
  ConfirmEmailDto,
} from "../../types/auth";

export const authService = {
  async register(dto: RegisterDto): Promise<RegisterResponse> {
    const payload = {
      email: dto.email,
      name: dto.name,
      password: dto.password,
      confirmPassword: dto.confirmPassword,
      clientConfirmationUrl: dto.clientConfirmationUrl,
    };

    const res = await api.post("/api/accounts/register", payload);
    return res.data;
  },

  async login(dto: LoginDto): Promise<LoginResponse> {
    const payload = {
      email: dto.email,
      password: dto.password,
    };

    const res = await api.post("/api/accounts/login", payload);

    const data: LoginResponse = res.data;

    setAuthToken(data.token);
    localStorage.setItem("authToken", data.token);

    return data;
  },

  async logout() {
    setAuthToken(null);
    localStorage.removeItem("authToken");
  },

  async getMe(): Promise<UserMe> {
    const token = localStorage.getItem("authToken");

    if (!token) {
      throw new Error("No token");
    }

    const res = await api.get("/api/accounts/me");
    return res.data;
  },

  async changePassword(dto: ChangePasswordDto) {
    await api.post("/api/accounts/change-password", dto);
  },

  async forgotPassword(dto: ForgotPasswordDto) {
    await api.post("/api/accounts/forgot-password", dto);
  },

  async resetPassword(dto: ResetPasswordDto) {
    await api.post("/api/accounts/reset-password", dto);
  },

  async confirmEmail(dto: ConfirmEmailDto): Promise<void> {
    await api.get("/api/accounts/confirm-email", {
      params: {
        email: dto.email,
        token: dto.token,
      },
    });
  },
};
