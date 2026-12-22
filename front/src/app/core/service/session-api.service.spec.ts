import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { expect } from '@jest/globals';

import { SessionApiService } from './session-api.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Session } from '../models/session.interface';

describe('SessionApiService', () => {
  let service: SessionApiService;
  let httpMock: HttpTestingController;
  let done: boolean;
  const sessions: Session[] = [
    {
      id: 1,
      name: 'Yoga du matin',
      description: 'Séance douce',
      date: new Date('2024-01-01'),
      teacher_id: 1,
      users: [1, 2],
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: 2,
      name: 'Yoga du soir',
      description: 'Séance de relaxation',
      date: new Date('2024-01-02'),
      teacher_id: 2,
      users: [],
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
  ];
  const session = sessions[0];


  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(SessionApiService);
    httpMock = TestBed.inject(HttpTestingController);
    done = false;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should get all sessions', () => {
    service.all().subscribe((result) => {
      expect(result).toEqual(sessions);
    });
    const req = httpMock.expectOne('api/session');
    expect(req.request.method).toBe('GET');
    req.flush(sessions);
  });

  it('should get session by id', () => {
    service.detail('1').subscribe((result) => {
      expect(result).toEqual(session);
    });
    const req = httpMock.expectOne('api/session/1');
    expect(req.request.method).toBe('GET');
    req.flush(session);
  });

  it('should delete session by id', () => {
    service.delete('1').subscribe(() => {
      done = true;
    });
    const req = httpMock.expectOne('api/session/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
    expect(done).toBe(true);
  });

  it('should create session', () => {
    service.create(session).subscribe((result) => {
      expect(result).toEqual(session);
    });
    const req = httpMock.expectOne('api/session');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(session);
    req.flush(session);
  });

  it('should update session by id', () => {
    service.update('1', session).subscribe((result) => {
      expect(result).toEqual(session);
    });
    const req = httpMock.expectOne('api/session/1');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(session);
    req.flush(session);
  });

  it('should participate session by id and user id', () => {
    service.participate('1', '1').subscribe(() => {
      done = true;
    });
    const req = httpMock.expectOne('api/session/1/participate/1');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toBe(null);
    req.flush(null);
    expect(done).toBe(true);
  });

  it('should unparticipate session by id and user id', () => {
    service.unParticipate('1', '1').subscribe(() => {
      done = true;
    });
    const req = httpMock.expectOne('api/session/1/participate/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
    expect(done).toBe(true);
  });
});
