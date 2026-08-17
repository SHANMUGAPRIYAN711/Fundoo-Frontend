import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ViewService {
  private isGridViewSubject = new BehaviorSubject<boolean>(true);
  isGridView$ = this.isGridViewSubject.asObservable();

  private currentFilterSubject = new BehaviorSubject<string>('notes');
  currentFilter$ = this.currentFilterSubject.asObservable();

  private searchQuerySubject = new BehaviorSubject<string>('');
  searchQuery$ = this.searchQuerySubject.asObservable();

  toggleGridView() {
    this.isGridViewSubject.next(!this.isGridViewSubject.value);
  }

  setFilter(filter: string) {
    this.currentFilterSubject.next(filter);
  }

  setSearchQuery(query: string) {
    this.searchQuerySubject.next(query);
  }
}
