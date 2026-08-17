import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NoteCardComponent } from './note-card';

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

describe('NoteCardComponent', () => {
  let component: NoteCardComponent;
  let fixture: ComponentFixture<NoteCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoteCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NoteCardComponent);
    component = fixture.componentInstance;
    component.note = note as any;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
