import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdottoFormComponent } from './prodotto-form-component';

describe('ProdottoFormComponent', () => {
  let component: ProdottoFormComponent;
  let fixture: ComponentFixture<ProdottoFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdottoFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProdottoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
