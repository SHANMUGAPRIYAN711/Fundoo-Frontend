import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { EditNoteDialog } from './edit-note-dialog';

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
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('EditNoteDialog', () => {
  let component: EditNoteDialog;
  let fixture: ComponentFixture<EditNoteDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditNoteDialog],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: MAT_DIALOG_DATA, useValue: note },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EditNoteDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
