import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { ReminderDialog } from './reminder-dialog';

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
  reminders: [],
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
};

describe('ReminderDialog', () => {
  let component: ReminderDialog;
  let fixture: ComponentFixture<ReminderDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReminderDialog],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: MAT_DIALOG_DATA, useValue: note },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ReminderDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
