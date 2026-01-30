import { TestBed } from '@angular/core/testing';

import { CargaModalService } from './carga-modal.service';

describe('CargaModalService', () => {
  let service: CargaModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CargaModalService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
