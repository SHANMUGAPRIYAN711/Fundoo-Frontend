import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import { Note } from '../models/note.model';
import { CreateNoteRequest } from '../models/create-note-request.model';
import { ApiResponse } from '../models/api-response.model';
import { PageResponse } from '../models/page.model';
import { Label } from '../models/label.model';
import { Collaborator } from '../models/collaborator.model';
import { Reminder } from '../models/reminder.model';

@Injectable({
  providedIn: 'root'
})
export class NoteService {

  private readonly apiUrl = `${environment.apiUrl}/notes`;
  private readonly labelsUrl = `${environment.apiUrl}/labels`;
  private readonly remindersUrl = `${environment.apiUrl}/reminders`;

  constructor(
    private http: HttpClient
  ) { }

  createNote(note: CreateNoteRequest): Observable<ApiResponse<Note>> {
    return this.http.post<ApiResponse<Note>>(
      this.apiUrl,
      note
    );
  }

  getNotes(
    page: number = 0,
    size: number = 10,
    sortBy: string = 'id',
    direction: string = 'asc'
  ): Observable<ApiResponse<PageResponse<Note>>> {
    const params = new HttpParams()
      .set('page', page)
      .set('size', size)
      .set('sortBy', sortBy)
      .set('direction', direction);

    return this.http.get<ApiResponse<PageResponse<Note>>>(
      this.apiUrl,
      { params }
    );
  }

  getNote(id: number): Observable<ApiResponse<Note>> {
    return this.http.get<ApiResponse<Note>>(
      `${this.apiUrl}/${id}`
    );
  }

  updateNote(id: number, note: any): Observable<ApiResponse<Note>> {
    return this.http.put<ApiResponse<Note>>(
      `${this.apiUrl}/${id}`,
      note
    );
  }

  deleteNote(id: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(
      `${this.apiUrl}/${id}`
    );
  }

  togglePin(id: number): Observable<ApiResponse<Note>> {
    return this.http.patch<ApiResponse<Note>>(
      `${this.apiUrl}/${id}/pin`,
      {}
    );
  }

  toggleArchive(id: number): Observable<ApiResponse<Note>> {
    return this.http.patch<ApiResponse<Note>>(
      `${this.apiUrl}/${id}/archive`,
      {}
    );
  }

  toggleTrash(id: number): Observable<ApiResponse<Note>> {
    return this.http.patch<ApiResponse<Note>>(
      `${this.apiUrl}/${id}/trash`,
      {}
    );
  }

  updateColor(id: number, color: string): Observable<ApiResponse<Note>> {
    let cleanColor = color;
    if (cleanColor.startsWith('#')) {
      cleanColor = '%23' + cleanColor.substring(1);
    }
    return this.http.patch<ApiResponse<Note>>(
      `${this.apiUrl}/${id}/color?color=${cleanColor}`,
      {}
    );
  }

  // --- Search ---
  searchNotes(query: string): Observable<ApiResponse<Note[]>> {
    return this.http.get<ApiResponse<Note[]>>(
      `${this.apiUrl}/search`,
      { params: { query } }
    );
  }

  // --- Labels ---
  getLabels(): Observable<ApiResponse<Label[]>> {
    return this.http.get<ApiResponse<Label[]>>(this.labelsUrl);
  }

  createLabel(name: string): Observable<ApiResponse<Label>> {
    return this.http.post<ApiResponse<Label>>(this.labelsUrl, { name });
  }

  addLabelToNote(noteId: number, labelId: number): Observable<ApiResponse<Note>> {
    return this.http.post<ApiResponse<Note>>(`${this.labelsUrl}/notes/${noteId}/labels/${labelId}`, {});
  }

  removeLabelFromNote(noteId: number, labelId: number): Observable<ApiResponse<Note>> {
    return this.http.delete<ApiResponse<Note>>(`${this.labelsUrl}/notes/${noteId}/labels/${labelId}`);
  }

  // --- Collaborators ---
  addCollaborator(noteId: number, email: string): Observable<ApiResponse<Collaborator>> {
    return this.http.post<ApiResponse<Collaborator>>(`${this.apiUrl}/${noteId}/collaborators`, { email, role: 'EDITOR' });
  }

  removeCollaborator(noteId: number, collabId: number): Observable<ApiResponse<void>> {
    return this.http.delete<ApiResponse<void>>(`${this.apiUrl}/${noteId}/collaborators/${collabId}`);
  }

  // --- Reminders ---
  addReminder(noteId: number, remindAt: string): Observable<ApiResponse<Reminder>> {
    return this.http.post<ApiResponse<Reminder>>(`${this.apiUrl}/${noteId}/reminders`, { remindAt });
  }

  snoozeReminder(reminderId: number, minutes: number = 15): Observable<ApiResponse<Reminder>> {
    return this.http.patch<ApiResponse<Reminder>>(`${this.remindersUrl}/${reminderId}/snooze?minutes=${minutes}`, {});
  }

}
