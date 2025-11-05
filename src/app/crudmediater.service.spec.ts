import { TestBed } from '@angular/core/testing';

import { CrudmediaterService } from './crudmediater.service';

describe('CrudmediaterService', () => {
  let service: CrudmediaterService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CrudmediaterService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
