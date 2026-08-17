export interface RegisterRequest {

  firstName: string;

  lastName: string;

  email: string;

  password: string;

  phoneNumber: string;

}

export interface LoginRequest {

  email: string;

  password: string;

}

export interface AuthResponse<T> {

  success: boolean;

  message: string;

  data: T;

}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  newPassword: string;
}