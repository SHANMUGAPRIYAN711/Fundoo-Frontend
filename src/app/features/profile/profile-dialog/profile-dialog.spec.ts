import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';

import { UserService } from '../../../core/services/user.service';
import { ProfileDialog } from './profile-dialog';

describe('ProfileDialog', () => {
  let component: ProfileDialog;
  let fixture: ComponentFixture<ProfileDialog>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    userServiceSpy = jasmine.createSpyObj<UserService>('UserService', ['getUserProfile']);
    userServiceSpy.getUserProfile.and.returnValue(of({
      status: 200,
      message: 'ok',
      data: {
        id: 1,
        firstName: 'Test',
        lastName: 'User',
        email: 'user@example.com',
      },
    } as any));

    await TestBed.configureTestingModule({
      imports: [ProfileDialog],
      providers: [
        { provide: MatDialogRef, useValue: { close: () => undefined } },
        { provide: UserService, useValue: userServiceSpy },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProfileDialog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
