import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

import { NoteService } from '../../../core/services/note.service';
import { CreateNoteRequest } from '../../../core/models/create-note-request.model';
import { NoteRefreshService } from '../../../core/services/note-refresh.service';

@Component({
  selector: 'app-create-note',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './create-note.html',
  styleUrl: './create-note.scss'
})
export class CreateNoteComponent {

  isExpanded = false;
  title = '';
  description = '';

  color = '#ffffff';
  isPinned = false;
  isArchived = false;

  colors = [
    '#ffffff', '#f28b82', '#fbbc04', '#fff475', '#ccff90',
    '#a7ffeb', '#cbf0f8', '#aecbfa', '#d7aefb', '#fdcfe8', '#e6c9a8', '#e8eaed'
  ];

  constructor(
    private noteService: NoteService,
    private refreshService: NoteRefreshService
  ) { }

  expand(): void {
    this.isExpanded = true;
  }

  togglePin(event: Event): void {
    event.stopPropagation();
    this.isPinned = !this.isPinned;
  }

  toggleArchive(event: Event): void {
    event.stopPropagation();
    this.isArchived = !this.isArchived;
    this.close(); // Save immediately when archiving from create
  }

  selectColor(newColor: string): void {
    this.color = newColor;
  }

  close(): void {
    if (!this.title.trim() && !this.description.trim() && !this.isPinned && !this.isArchived && this.color === '#ffffff') {
      this.reset();
      return;
    }

    // Google keep allows saving empty text note if pinned/colored, but let's just save
    const note: CreateNoteRequest = {
      title: this.title,
      description: this.description,
      color: this.color,
      pinned: this.isPinned,
      archived: this.isArchived,
      trashed: false
    };

    this.noteService.createNote(note).subscribe({
      next: (response) => {
        this.reset();
        this.refreshService.refresh();
      },
      error: (error) => {
        console.error(error);
        alert('Failed to save note');
      }
    });
  }

  reset(): void {
    this.title = '';
    this.description = '';
    this.color = '#ffffff';
    this.isPinned = false;
    this.isArchived = false;
    this.isExpanded = false;
  }
}