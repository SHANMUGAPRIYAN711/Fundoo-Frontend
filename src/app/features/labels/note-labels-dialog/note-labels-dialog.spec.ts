import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';

import { NoteService } from '../../../core/services/note.service';
import { NoteLabelsDialog } from './note-labels-dialog';

const note = {
  id: 1,
  title: 'Test note',
  description: 'Test description',
  color: '#ffffff',
  pinned: false,
  archived: false,
  trashed: false,
  ownerId: 1,
  ownerEmail: 'user@example.com',
  labels: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('NoteLabelsDialog', () => {
  let component: NoteLabelsDialog;
  let fixture: ComponentFixture<NoteLabelsDialog>;
  let noteServiceSpy: jasmine.SpyObj<NoteService>;

  beforeEach(async () => {
    noteServiceSpy = jasmine.createSpyObj<NoteService>('NoteService', ['getLabels']);
    noteServiceSpy.getLabels.and.returnValue(of({
      status: 200,
      success: true,
      message: 'ok',
      data: [],
    }));

    await TestBed.configureTestingModule({
      imports: [NoteLabelsDialog],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: MAT_DIALOG_DATA, useValue: note },
        { provide: NoteService, useValue: noteServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NoteLabelsDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
