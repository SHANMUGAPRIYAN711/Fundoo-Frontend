import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';

import { NoteService } from '../../../core/services/note.service';
import { EditLabelsDialog } from './edit-labels-dialog';

describe('EditLabelsDialog', () => {
  let component: EditLabelsDialog;
  let fixture: ComponentFixture<EditLabelsDialog>;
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
      imports: [EditLabelsDialog],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: NoteService, useValue: noteServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EditLabelsDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
