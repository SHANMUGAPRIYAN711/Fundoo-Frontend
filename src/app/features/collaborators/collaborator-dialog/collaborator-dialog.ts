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
import { Collaborator } from '../../../core/models/collaborator.model';

@Component({
  selector: 'app-collaborator-dialog',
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
  templateUrl: './collaborator-dialog.html',
  styleUrl: './collaborator-dialog.scss'
})
export class CollaboratorDialog {
  private readonly noteService = inject(NoteService);
  private readonly refreshService = inject(NoteRefreshService);
  private readonly snackBar = inject(MatSnackBar);

  collaboratorEmail = '';
  collaborators: Collaborator[] = [];
  isAdding = false;

  constructor(
    public dialogRef: MatDialogRef<CollaboratorDialog>,
    @Inject(MAT_DIALOG_DATA) public note: Note
  ) {
    this.collaborators = note.collaborators ? [...note.collaborators] : [];
  }

  addCollaborator(): void {
    const email = this.collaboratorEmail.trim();
    if (!email) return;

    this.isAdding = true;
    this.noteService.addCollaborator(this.note.id, email).subscribe({
      next: (response) => {
        this.collaborators.push(response.data);
        this.collaboratorEmail = '';
        this.isAdding = false;
        this.snackBar.open('Collaborator added', 'Close', { duration: 2000 });
      },
      error: (err) => {
        this.isAdding = false;
        this.snackBar.open(err?.error?.message ?? 'Failed to add collaborator', 'Close', { duration: 3000 });
      }
    });
  }

  removeCollaborator(collab: Collaborator): void {
    this.noteService.removeCollaborator(this.note.id, collab.id).subscribe({
      next: () => {
        this.collaborators = this.collaborators.filter(c => c.id !== collab.id);
        this.snackBar.open('Collaborator removed', 'Close', { duration: 2000 });
      },
      error: (err) => {
        this.snackBar.open(err?.error?.message ?? 'Failed to remove collaborator', 'Close', { duration: 3000 });
      }
    });
  }

  close(): void {
    this.refreshService.refresh();
    this.dialogRef.close();
  }
}
