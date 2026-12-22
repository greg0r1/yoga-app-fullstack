import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { expect, jest } from '@jest/globals';
import { SessionService } from 'src/app/core/service/session.service';

import { LoginComponent } from './login.component';
import { provideRouter, Router } from '@angular/router';
import { AuthService } from '../../core/service/auth.service';
import { SessionInformation } from '../../core/models/sessionInformation.interface';
import { of, throwError } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authServiceMock: { login: jest.Mock };
  let sessionServiceMock: { logIn: jest.Mock };
  let router: Router;
  const user: SessionInformation = {
    token: 'jwt-token',
    type: 'Bearer',
    id: 1,
    username: 'yoga@studio.com',
    firstName: 'Admin',
    lastName: 'Admin',
    admin: true,
  };


  beforeEach(async () => {
    authServiceMock = { login: jest.fn() };
    sessionServiceMock = { logIn: jest.fn() };

    await TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: SessionService, useValue: sessionServiceMock },
        provideRouter([]),
        provideNoopAnimations(),
      ],
      imports: [LoginComponent]
    })
      .compileComponents();

    router = TestBed.inject(Router);
    jest.spyOn(router, 'navigate').mockResolvedValue(true);

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should log in and navigate to sessions', () => {
    authServiceMock.login.mockReturnValue(of(user));
    component.form.setValue({ email: 'yoga@studio.com', password: 'test!1234' });
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button[type="submit"]').click();
    expect(authServiceMock.login).toHaveBeenCalledWith({ email: 'yoga@studio.com', password: 'test!1234' });
    expect(sessionServiceMock.logIn).toHaveBeenCalledWith(user);
    expect(router.navigate).toHaveBeenCalledWith(['/sessions']);
  });

  it('should display an error when the credentials are wrong', () => {
    authServiceMock.login.mockReturnValue(throwError(() => new Error()));
    component.form.setValue({ email: 'yoga@studio.com', password: 'wrong' });
    fixture.detectChanges();

    fixture.nativeElement.querySelector('button[type="submit"]').click();
    fixture.detectChanges();

    const error = fixture.nativeElement.querySelector('.error');
    expect(error.textContent).toContain('An error occurred');
    expect(sessionServiceMock.logIn).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('should disable the submit button when required fields are missing', () => {
    const button = fixture.nativeElement.querySelector('button[type="submit"]');

    expect(button.disabled).toBe(true);
  });
});
