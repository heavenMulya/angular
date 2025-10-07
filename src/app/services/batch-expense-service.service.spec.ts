import { TestBed } from '@angular/core/testing';

import { BatchExpenseServiceService } from './batch-expense-service.service';

describe('BatchExpenseServiceService', () => {
  let service: BatchExpenseServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BatchExpenseServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
