export interface RegisterDto {
  email: string;
  name: string;
  password: string;
  confirmPassword: string;
  clientConfirmationUrl: string;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface ChangePasswordDto {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface ForgotPasswordDto {
  email: string;
  clientResetPasswordUrl: string;
}

export interface ResetPasswordDto {
  email: string;
  token: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface LoginResponse {
  token: string;
}

export interface RegisterResponse {
  message: string;
}

export interface UserMe {
  id: string;
  userName: string;
  email: string;
  bonusBalance: number;
  avatarUrl: string | null;
}

export interface ConfirmEmailDto {
  email: string;
  token: string;
}
