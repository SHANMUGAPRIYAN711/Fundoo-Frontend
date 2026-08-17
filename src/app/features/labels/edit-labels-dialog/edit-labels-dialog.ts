import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { NoteService } from '../../../core/services/note.service';
import { Label } from '../../../core/models/label.model';

@Component({
  selector: 'app-edit-labels-dialog',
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
  templateUrl: './edit-labels-dialog.html',
  styleUrl: './edit-labels-dialog.scss'
})
export class EditLabelsDialog implements OnInit {
  private readonly noteService = inject(NoteService);
  private readonly snackBar = inject(MatSnackBar);

  labels: Label[] = [];
  newLabelName = '';
  isCreating = false;

  constructor(public dialogRef: MatDialogRef<EditLabelsDialog>) {}

  ngOnInit(): void {
    this.loadLabels();
  }

  loadLabels(): void {
    this.noteService.getLabels().subscribe({
      next: (response) => {
        this.labels = response.data || [];
      },
      error: (err) => {
        console.error('Failed to load labels', err);
      }
    });
  }

  createLabel(): void {
    const name = this.newLabelName.trim();
    if (!name) return;

    this.isCreating = true;
    this.noteService.createLabel(name).subscribe({
      next: (response) => {
        this.labels.push(response.data);
        this.newLabelName = '';
        this.isCreating = false;
        this.snackBar.open('Label created', 'Close', { duration: 2000 });
      },
      error: (err) => {
        this.isCreating = false;
        this.snackBar.open(err?.error?.message ?? 'Failed to create label', 'Close', { duration: 3000 });
      }
    });
  }

  close(): void {
    this.dialogRef.close();
  }
}
