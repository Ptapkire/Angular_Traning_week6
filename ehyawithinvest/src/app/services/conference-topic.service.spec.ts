import { TestBed } from '@angular/core/testing';

import { ConferenceTopicService } from './conference-topic.service';

describe('ConferenceTopicService', () => {
  let service: ConferenceTopicService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConferenceTopicService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
