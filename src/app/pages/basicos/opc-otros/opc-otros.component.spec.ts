import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpcOtrosComponent } from './opc-otros.component';

describe('OpcOtrosComponent', () => {
  let component: OpcOtrosComponent;
  let fixture: ComponentFixture<OpcOtrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpcOtrosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpcOtrosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
