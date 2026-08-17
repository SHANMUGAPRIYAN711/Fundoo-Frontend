import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private readonly THEME_KEY = 'theme';

  initializeTheme(): void {

    const savedTheme =
      localStorage.getItem(this.THEME_KEY) ?? 'light';

    document.body.classList.remove(
      'light-theme',
      'dark-theme'
    );

    document.body.classList.add(`${savedTheme}-theme`);

  }

  toggleTheme(): void {

    const current =
      localStorage.getItem(this.THEME_KEY) ?? 'light';

    const next =
      current === 'light'
        ? 'dark'
        : 'light';

    localStorage.setItem(this.THEME_KEY, next);

    this.initializeTheme();

  }

  isDarkTheme(): boolean {

    return (
      localStorage.getItem(this.THEME_KEY) === 'dark'
    );

  }

}