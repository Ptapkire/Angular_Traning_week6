import { TestBed } from '@angular/core/testing';

import { ImagegridserviceService } from './imagegridservice.service';

describe('ImagegridserviceService', () => {
  let service: ImagegridserviceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ImagegridserviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
