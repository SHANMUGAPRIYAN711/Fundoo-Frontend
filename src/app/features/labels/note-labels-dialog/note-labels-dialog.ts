import { Component, Inject, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { NoteService } from '../../../core/services/note.service';
import { NoteRefreshService } from '../../../core/services/note-refresh.service';
import { Note } from '../../../core/models/note.model';
import { Label } from '../../../core/models/label.model';

@Component({
  selector: 'app-note-labels-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatSnackBarModule
  ],
  templateUrl: './note-labels-dialog.html',
  styleUrl: './note-labels-dialog.scss'
})
export class NoteLabelsDialog implements OnInit {
  private readonly noteService = inject(NoteService);
  private readonly refreshService = inject(NoteRefreshService);
  private readonly snackBar = inject(MatSnackBar);

  allLabels: Label[] = [];
  noteLabelIds: Set<number> = new Set();
  searchText = '';

  constructor(
    public dialogRef: MatDialogRef<NoteLabelsDialog>,
    @Inject(MAT_DIALOG_DATA) public note: Note
  ) {
    if (note.labels) {
      note.labels.forEach(l => this.noteLabelIds.add(l.id));
    }
  }

  ngOnInit(): void {
    this.noteService.getLabels().subscribe({
      next: (response) => {
        this.allLabels = response.data || [];
      },
      error: (err) => console.error(err)
    });
  }

  get filteredLabels(): Label[] {
    if (!this.searchText.trim()) {
      return this.allLabels;
    }
    const query = this.searchText.toLowerCase();
    return this.allLabels.filter(l => l.name.toLowerCase().includes(query));
  }

  hasLabel(labelId: number): boolean {
    return this.noteLabelIds.has(labelId);
  }

  toggleLabel(label: Label, checked: boolean): void {
    if (checked) {
      this.noteLabelIds.add(label.id);
      this.noteService.addLabelToNote(this.note.id, label.id).subscribe({
        next: () => this.refreshService.refresh(),
        error: () => {
          this.noteLabelIds.delete(label.id);
          this.snackBar.open('Failed to add label', 'Close', { duration: 2000 });
        }
      });
    } else {
      this.noteLabelIds.delete(label.id);
      this.noteService.removeLabelFromNote(this.note.id, label.id).subscribe({
        next: () => this.refreshService.refresh(),
        error: () => {
          this.noteLabelIds.add(label.id);
          this.snackBar.open('Failed to remove label', 'Close', { duration: 2000 });
        }
      });
    }
  }

  close(): void {
    this.dialogRef.close();
  }
}
