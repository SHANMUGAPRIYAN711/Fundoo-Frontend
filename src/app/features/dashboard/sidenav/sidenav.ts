import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { ViewService } from '../../../core/services/view.service';
import { NoteService } from '../../../core/services/note.service';
import { Label } from '../../../core/models/label.model';
import { EditLabelsDialog } from '../../labels/edit-labels-dialog/edit-labels-dialog';
import { NoteRefreshService } from '../../../core/services/note-refresh.service';

@Component({
  selector: 'app-sidenav',
  standalone: true,
  imports: [
    CommonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule
  ],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.scss'
})
export class SidenavComponent implements OnInit {
  private readonly viewService = inject(ViewService);
  private readonly noteService = inject(NoteService);
  private readonly refreshService = inject(NoteRefreshService);
  private readonly dialog = inject(MatDialog);
  
  currentView = 'notes';
  labels: Label[] = [];

  ngOnInit() {
    this.viewService.currentFilter$.subscribe(filter => this.currentView = filter);
    
    this.loadLabels();
    this.refreshService.refresh$.subscribe(() => this.loadLabels());
  }

  loadLabels(): void {
    this.noteService.getLabels().subscribe({
      next: (response) => {
        this.labels = response.data || [];
      },
      error: (err) => console.error('Failed to load labels', err)
    });
  }

  selectView(view: string): void {
    this.viewService.setFilter(view);
  }

  openEditLabels(): void {
    const dialogRef = this.dialog.open(EditLabelsDialog, {
      width: '350px'
    });
    
    dialogRef.afterClosed().subscribe(() => {
      this.refreshService.refresh();
    });
  }
}