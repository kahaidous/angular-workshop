import { TestBed } from '@angular/core/testing';

import { TaskDraft } from './task-draft';

describe('TaskDraft', () => {
  let service: TaskDraft;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskDraft);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
