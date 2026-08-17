import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { CollaboratorDialog } from './collaborator-dialog';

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
  collaborators: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('CollaboratorDialog', () => {
  let component: CollaboratorDialog;
  let fixture: ComponentFixture<CollaboratorDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CollaboratorDialog],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: MAT_DIALOG_DATA, useValue: note },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CollaboratorDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
