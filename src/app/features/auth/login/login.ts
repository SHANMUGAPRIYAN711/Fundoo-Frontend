import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { AuthService } from '../../../core/services/auth.service';
import { LoginRequest } from '../../../core/models/auth.model';
import { LoginResponse } from '../../../core/models/login-response.model';

import { TokenService } from '../../../core/services/token.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    ReactiveFormsModule,

    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class LoginComponent {

  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);
  private readonly tokenService = inject(TokenService);

  hidePassword = true;
  isSubmitting = false;

  loginForm = this.fb.group({

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    password: [
      '',
      [
        Validators.required
      ]
    ]

  });

  togglePassword(): void {
    this.hidePassword = !this.hidePassword;
  }

  onSubmit(): void {

    if (this.loginForm.invalid) {

      this.loginForm.markAllAsTouched();

      return;

    }

    this.isSubmitting = true;

    const request: LoginRequest = this.loginForm.getRawValue() as LoginRequest;

    this.authService.login(request).subscribe({

      next: (response: LoginResponse) => {

        this.isSubmitting = false;

        this.tokenService.setToken(response.data.token);

        this.snackBar.open(
          response.message,
          'Close',
          {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top'
          }
        );

        this.router.navigate(['/dashboard']).then(success => {
          console.log('Navigation Success:', success);
        });

      },

      error: (error) => {

        this.isSubmitting = false;

        this.snackBar.open(

          error?.error?.message ?? 'Login Failed',

          'Close',

          {
            duration: 3000,
            panelClass: ['error-snackbar']
          }

        );

      }

    });

  }

}