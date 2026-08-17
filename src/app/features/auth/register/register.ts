import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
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

import { Router } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { AuthService } from '../../../core/services/auth.service';
import { RegisterRequest } from '../../../core/models/auth.model';

@Component({
  selector: 'app-register',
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
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);

  private snackBar = inject(MatSnackBar);

  private router = inject(Router);

  hidePassword = true;

  isSubmitting = false;

  registerForm = this.fb.group({

    firstName: ['', [
      Validators.required,
      Validators.minLength(2)
    ]],

    lastName: [''],

    email: ['', [
      Validators.required,
      Validators.email
    ]],

    password: ['', [
      Validators.required,
      Validators.minLength(8)
    ]],

    phoneNumber: ['']

  });

  togglePassword(): void {

    this.hidePassword = !this.hidePassword;

  }

  onSubmit(): void {

    if (this.registerForm.invalid) {

      this.registerForm.markAllAsTouched();

      return;

    }

    this.isSubmitting = true;

    const request: RegisterRequest = this.registerForm.getRawValue() as RegisterRequest;

    this.authService.register(request).subscribe({

      next: (response) => {

        this.isSubmitting = false;

        this.snackBar.open(

          response.message,

          'Close',

          {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          }

        );

        this.router.navigate(['/login']);

      },

      error: (error) => {

        this.isSubmitting = false;

        this.snackBar.open(

          error?.error?.message ?? 'Registration Failed',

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