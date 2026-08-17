export interface LoginResponse {
  statusCode: number;
  message: string;
  data: LoginData;
  timestamp: string;
}

export interface LoginData {
  token: string;
  email: string;
  firstName: string;
  lastName: string;
}