import { TestBed } from '@angular/core/testing';

import { BatchCreationServiceService } from './batch-creation-service.service';

describe('BatchCreationServiceService', () => {
  let service: BatchCreationServiceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(BatchCreationServiceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
