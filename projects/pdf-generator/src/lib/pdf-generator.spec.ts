import { TestBed } from '@angular/core/testing';

import { PdfGeneratorService } from './pdf-generator';

describe('PdfGeneratorService', () => {
  let service: PdfGeneratorService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({}).compileComponents();

    service = TestBed.inject(PdfGeneratorService);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });
});
