import { Component, EventEmitter, Output, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';

import { FormsModule } from '@angular/forms';

import { TokenService } from '../../../core/services/token.service';
import { ThemeService } from '../../../core/services/theme.service';
import { ViewService } from '../../../core/services/view.service';
import { MatDialog } from '@angular/material/dialog';
import { ProfileDialog } from '../../profile/profile-dialog/profile-dialog';
import { UserService } from '../../../core/services/user.service';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatInputModule
  ],
  templateUrl: './toolbar.html',
  styleUrl: './toolbar.scss'
})
export class ToolbarComponent implements OnInit {

  private readonly router = inject(Router);
  private readonly tokenService = inject(TokenService);
  private readonly themeService = inject(ThemeService);
  private readonly viewService = inject(ViewService);
  private readonly dialog = inject(MatDialog);
  private readonly userService = inject(UserService);
  
  @Output()
  menuClick = new EventEmitter<void>();

  searchText = '';
  isGridView = true;
  userInitial = 'U';

  ngOnInit() {
    this.viewService.isGridView$.subscribe(isGrid => this.isGridView = isGrid);
    this.viewService.searchQuery$.subscribe(query => this.searchText = query);

    const token = this.tokenService.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const email = payload.sub || payload.email || 'user@example.com';
        this.userInitial = email.charAt(0).toUpperCase();
      } catch {}
    }

    this.userService.getUserProfile().subscribe({
      next: (response) => {
        if (response.data && response.data.firstName) {
          this.userInitial = response.data.firstName.charAt(0).toUpperCase();
        }
      },
      error: () => {}
    });
  }

  openProfile(): void {
    this.dialog.open(ProfileDialog, {
      width: '350px',
      position: { top: '64px', right: '24px' }
    });
  }

  onSearchChange() {
    this.viewService.setSearchQuery(this.searchText);
  }

  toggleMenu(): void {
    this.menuClick.emit();
  }

  toggleView(): void {
    this.viewService.toggleGridView();
  }

  refresh(): void {
    window.location.reload();
  }

  logout(): void {
    this.tokenService.removeToken();
    this.router.navigate(['/login']);
  }
  
  toggleTheme(): void {
    this.themeService.toggleTheme();
  }

  isDarkTheme(): boolean {
    return this.themeService.isDarkTheme();
  }

}