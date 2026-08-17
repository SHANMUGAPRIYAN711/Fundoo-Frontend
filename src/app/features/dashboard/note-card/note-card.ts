import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { Note } from '../../../core/models/note.model';

@Component({
  selector: 'app-note-card',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule
  ],
  templateUrl: './note-card.html',
  styleUrl: './note-card.scss'
})
export class NoteCardComponent {

  @Input() note!: Note;
  @Output() action = new EventEmitter<{ type: string, payload?: any }>();

  colors = [
    '#ffffff', '#f28b82', '#fbbc04', '#fff475', '#ccff90',
    '#a7ffeb', '#cbf0f8', '#aecbfa', '#d7aefb', '#fdcfe8', '#e6c9a8', '#e8eaed'
  ];

  onColorSelect(color: string): void {
    this.action.emit({ type: 'color', payload: color });
  }

  onTogglePin(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'pin' });
  }

  onToggleArchive(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'archive' });
  }

  onToggleTrash(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'trash' });
  }

  onDeleteForever(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'delete' });
  }

  onRestore(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'restore' });
  }

  onEdit(): void {
    this.action.emit({ type: 'edit', payload: this.note });
  }

  onOpenReminder(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'reminder', payload: this.note });
  }

  onOpenCollaborator(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'collaborator', payload: this.note });
  }

  onAddLabel(event: Event): void {
    event.stopPropagation();
    this.action.emit({ type: 'add-label', payload: this.note });
  }
}