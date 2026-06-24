import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormularioBicicleta } from './formulario-bicicleta';

describe('FormularioBicicleta', () => {
  let component: FormularioBicicleta;
  let fixture: ComponentFixture<FormularioBicicleta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormularioBicicleta],
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioBicicleta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
