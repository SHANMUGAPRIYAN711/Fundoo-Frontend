import { Component, Inject, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { NoteService } from '../../../core/services/note.service';
import { Note } from '../../../core/models/note.model';
import { NoteRefreshService } from '../../../core/services/note-refresh.service';

@Component({
  selector: 'app-reminder-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatSnackBarModule
  ],
  templateUrl: './reminder-dialog.html',
  styleUrl: './reminder-dialog.scss'
})
export class ReminderDialog {
  private readonly noteService = inject(NoteService);
  private readonly refreshService = inject(NoteRefreshService);
  private readonly snackBar = inject(MatSnackBar);

  customDate = '';
  customTime = '';
  isAdding = false;

  constructor(
    public dialogRef: MatDialogRef<ReminderDialog>,
    @Inject(MAT_DIALOG_DATA) public note: Note
  ) {}

  setPresetReminder(preset: string): void {
    const now = new Date();
    let remindAt: Date;

    switch (preset) {
      case 'later-today':
        remindAt = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 20, 0, 0);
        if (remindAt <= now) {
          remindAt.setDate(remindAt.getDate() + 1);
        }
        break;
      case 'tomorrow':
        remindAt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 8, 0, 0);
        break;
      case 'next-week':
        const daysUntilMonday = (8 - now.getDay()) % 7 || 7;
        remindAt = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilMonday, 8, 0, 0);
        break;
      default:
        return;
    }

    this.addReminder(remindAt.toISOString());
  }

  setCustomReminder(): void {
    if (!this.customDate || !this.customTime) {
      this.snackBar.open('Please select both date and time', 'Close', { duration: 2000 });
      return;
    }

    const remindAt = new Date(`${this.customDate}T${this.customTime}:00`);
    if (remindAt <= new Date()) {
      this.snackBar.open('Reminder must be in the future', 'Close', { duration: 2000 });
      return;
    }

    this.addReminder(remindAt.toISOString());
  }

  private addReminder(remindAt: string): void {
    this.isAdding = true;
    this.noteService.addReminder(this.note.id, remindAt).subscribe({
      next: () => {
        this.isAdding = false;
        this.snackBar.open('Reminder set', 'Close', { duration: 2000 });
        this.refreshService.refresh();
        this.dialogRef.close();
      },
      error: (err) => {
        this.isAdding = false;
        this.snackBar.open(err?.error?.message ?? 'Failed to set reminder', 'Close', { duration: 3000 });
      }
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}
