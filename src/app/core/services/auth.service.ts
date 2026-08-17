import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { RegisterRequest, LoginRequest, ForgotPasswordRequest, ResetPasswordRequest } from '../models/auth.model';
import { LoginResponse } from '../models/login-response.model';
import { ApiResponse } from '../models/api-response.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);

  private readonly BASE_URL = `${environment.apiUrl}/users`;

  register(request: RegisterRequest): Observable<ApiResponse<User>> {

    return this.http.post<ApiResponse<User>>(
      `${this.BASE_URL}/register`,
      request
    );

  }

  login(request: LoginRequest): Observable<LoginResponse> {

    return this.http.post<LoginResponse>(
      `${this.BASE_URL}/login`,
      request
    );

  }

  forgotPassword(email: string): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(
      `${this.BASE_URL}/forgot-password`,
      { email }
    );
  }

  resetPassword(request: ResetPasswordRequest): Observable<ApiResponse<string>> {
    return this.http.post<ApiResponse<string>>(
      `${this.BASE_URL}/reset-password`,
      request
    );
  }

  verifyEmail(token: string): Observable<ApiResponse<string>> {
    return this.http.get<ApiResponse<string>>(
      `${this.BASE_URL}/verify-email?token=${token}`
    );
  }

}