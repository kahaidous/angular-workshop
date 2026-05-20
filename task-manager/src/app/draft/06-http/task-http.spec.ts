import { TestBed } from '@angular/core/testing';

import { TaskHttp } from './task-http';

describe('TaskHttp', () => {
  let service: TaskHttp;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskHttp);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
