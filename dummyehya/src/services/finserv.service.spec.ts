import { TestBed } from '@angular/core/testing';

import { FinservService } from './finserv.service';

describe('FinservService', () => {
  let service: FinservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FinservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
