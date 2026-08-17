import { Component, ViewChild, OnInit, inject } from '@angular/core';

import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatDialog } from '@angular/material/dialog';

import { ToolbarComponent } from './toolbar/toolbar';
import { SidenavComponent } from './sidenav/sidenav';
import { CreateNoteComponent } from './create-note/create-note';
import { NoteCardComponent } from './note-card/note-card';
import { EditNoteDialog } from './edit-note-dialog/edit-note-dialog';
import { CollaboratorDialog } from '../collaborators/collaborator-dialog/collaborator-dialog';
import { ReminderDialog } from '../reminders/reminder-dialog/reminder-dialog';
import { EditLabelsDialog } from '../labels/edit-labels-dialog/edit-labels-dialog';
import { NoteLabelsDialog } from '../labels/note-labels-dialog/note-labels-dialog';

import { Note } from '../../core/models/note.model';
import { NoteService } from '../../core/services/note.service';
import { CommonModule } from '@angular/common';
import { NoteRefreshService } from '../../core/services/note-refresh.service';
import { ViewService } from '../../core/services/view.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatSidenavModule,
    ToolbarComponent,
    SidenavComponent,
    CreateNoteComponent,
    NoteCardComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {

  @ViewChild('drawer')
  drawer!: MatSidenav;

  notes: Note[] = [];
  pinnedNotes: Note[] = [];
  otherNotes: Note[] = [];

  currentFilter = 'notes';
  isGridView = true;
  searchQuery = '';

  private readonly noteService = inject(NoteService);
  private readonly refreshService = inject(NoteRefreshService);
  private readonly viewService = inject(ViewService);
  private readonly dialog = inject(MatDialog);

  ngOnInit(): void {
    this.viewService.isGridView$.subscribe(isGrid => this.isGridView = isGrid);
    
    this.viewService.currentFilter$.subscribe(filter => {
      this.currentFilter = filter;
      this.loadNotes();
    });

    this.viewService.searchQuery$.subscribe(query => {
      this.searchQuery = query;
      this.loadNotes();
    });

    this.refreshService.refresh$.subscribe(() => {
      this.loadNotes();
    });
  }

  loadNotes(): void {
    if (this.searchQuery.trim().length > 0) {
      this.noteService.searchNotes(this.searchQuery).subscribe({
        next: (response) => {
          this.processNotes(response.data);
        },
        error: (error) => console.error(error)
      });
    } else {
      // For simplicity here we fetch all and filter client side. In a real app we'd paginate/filter on backend.
      // Assuming getNotes gets active notes or we need to pass a specific endpoint.
      // The API doesn't specify endpoints for Trash/Archive specifically other than get all.
      // Let's assume getNotes(page, size) fetches everything for the user and we filter.
      this.noteService.getNotes(0, 100).subscribe({
        next: (response) => {
          this.processNotes(response.data.content);
        },
        error: (error) => console.error(error)
      });
    }
  }

  processNotes(allNotes: Note[]): void {
    let filteredNotes = allNotes;

    if (this.currentFilter === 'trash') {
      filteredNotes = allNotes.filter(n => n.trashed);
    } else if (this.currentFilter === 'archive') {
      filteredNotes = allNotes.filter(n => n.archived && !n.trashed);
    } else if (this.currentFilter === 'reminders') {
      filteredNotes = allNotes.filter(n => n.reminders && n.reminders.length > 0 && !n.trashed);
    } else if (this.currentFilter.startsWith('label-')) {
      const labelName = this.currentFilter.replace('label-', '');
      filteredNotes = allNotes.filter(n => !n.trashed && n.labels?.some(l => l.name === labelName));
    } else {
      // notes
      filteredNotes = allNotes.filter(n => !n.trashed && !n.archived);
    }

    this.notes = filteredNotes;

    if (this.currentFilter === 'notes' || this.currentFilter === 'reminders') {
      this.pinnedNotes = filteredNotes.filter(n => n.pinned);
      this.otherNotes = filteredNotes.filter(n => !n.pinned);
    } else {
      this.pinnedNotes = [];
      this.otherNotes = filteredNotes;
    }
  }

  onNoteAction(event: { type: string, payload?: any }, note: Note): void {
    const handleNext = () => this.refreshService.refresh();
    const handleError = (err: any) => {
      console.error('Action failed:', err);
      alert('Action failed');
    };

    switch (event.type) {
      case 'edit':
        this.dialog.open(EditNoteDialog, {
          data: event.payload,
          width: '600px',
          panelClass: 'edit-note-dialog-panel'
        });
        break;
      case 'color':
        this.noteService.updateColor(note.id, event.payload).subscribe({ next: handleNext, error: handleError });
        break;
      case 'pin':
        this.noteService.togglePin(note.id).subscribe({ next: handleNext, error: handleError });
        break;
      case 'archive':
        this.noteService.toggleArchive(note.id).subscribe({ next: handleNext, error: handleError });
        break;
      case 'trash':
        this.noteService.toggleTrash(note.id).subscribe({ next: handleNext, error: handleError });
        break;
      case 'delete':
        this.noteService.deleteNote(note.id).subscribe({ next: handleNext, error: handleError });
        break;
      case 'restore':
        // Restore is typically the same as toggling trash off
        this.noteService.toggleTrash(note.id).subscribe({ next: handleNext, error: handleError });
        break;
      case 'reminder':
        this.dialog.open(ReminderDialog, {
          data: event.payload,
          width: '400px'
        });
        break;
      case 'collaborator':
        this.dialog.open(CollaboratorDialog, {
          data: event.payload,
          width: '450px'
        });
        break;
      case 'add-label':
        this.dialog.open(NoteLabelsDialog, {
          data: event.payload,
          width: '350px'
        });
        break;
    }
  }

  toggleSidenav(): void {
    this.drawer.toggle();
  }

}