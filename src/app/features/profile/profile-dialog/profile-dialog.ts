import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';

import { TokenService } from '../../../core/services/token.service';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-profile-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './profile-dialog.html',
  styleUrl: './profile-dialog.scss'
})
export class ProfileDialog implements OnInit {
  private readonly tokenService = inject(TokenService);
  private readonly userService = inject(UserService);
  private readonly router = inject(Router);

  userEmail: string = '';
  userInitial: string = '';
  userName: string = '';

  constructor(public dialogRef: MatDialogRef<ProfileDialog>) {}

  ngOnInit(): void {
    // Decode email from JWT token as fallback
    const token = this.tokenService.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        this.userEmail = payload.sub || payload.email || 'user@example.com';
        this.userInitial = this.userEmail.charAt(0).toUpperCase();
      } catch {
        this.userEmail = 'user@example.com';
        this.userInitial = 'U';
      }
    }

    // Fetch actual user profile
    this.userService.getUserProfile().subscribe({
      next: (response) => {
        if (response.data) {
          const user = response.data;
          this.userName = `${user.firstName} ${user.lastName}`;
          this.userEmail = user.email;
          this.userInitial = user.firstName ? user.firstName.charAt(0).toUpperCase() : this.userEmail.charAt(0).toUpperCase();
        }
      },
      error: (err) => console.error('Failed to load user profile', err)
    });
  }

  signOut(): void {
    this.tokenService.removeToken();
    this.dialogRef.close();
    this.router.navigate(['/login']);
  }

  close(): void {
    this.dialogRef.close();
  }
}
