import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Note } from '../../../core/models/note.model';
import { NoteService } from '../../../core/services/note.service';
import { NoteRefreshService } from '../../../core/services/note-refresh.service';

@Component({
  selector: 'app-edit-note-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './edit-note-dialog.html',
  styleUrl: './edit-note-dialog.scss'
})
export class EditNoteDialog {
  
  noteData: any;
  
  colors = [
    '#ffffff', '#f28b82', '#fbbc04', '#fff475', '#ccff90',
    '#a7ffeb', '#cbf0f8', '#aecbfa', '#d7aefb', '#fdcfe8', '#e6c9a8', '#e8eaed'
  ];

  constructor(
    public dialogRef: MatDialogRef<EditNoteDialog>,
    @Inject(MAT_DIALOG_DATA) public data: Note,
    private noteService: NoteService,
    private refreshService: NoteRefreshService
  ) {
    this.noteData = { ...data };
  }

  close(): void {
    // Determine if changed
    if (this.noteData.title !== this.data.title || this.noteData.description !== this.data.description || this.noteData.color !== this.data.color || this.noteData.pinned !== this.data.pinned) {
      this.noteService.updateNote(this.noteData.id, this.noteData).subscribe({
        next: () => {
          this.refreshService.refresh();
          this.dialogRef.close();
        },
        error: (err) => {
          console.error(err);
          this.dialogRef.close();
        }
      });
    } else {
      this.dialogRef.close();
    }
  }

  selectColor(newColor: string): void {
    this.noteData.color = newColor;
  }

  togglePin(): void {
    this.noteData.pinned = !this.noteData.pinned;
  }
}
