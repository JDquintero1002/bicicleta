import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtualizarBicicleta } from './atualizar-bicicleta';

describe('AtualizarBicicleta', () => {
  let component: AtualizarBicicleta;
  let fixture: ComponentFixture<AtualizarBicicleta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AtualizarBicicleta],
    }).compileComponents();

    fixture = TestBed.createComponent(AtualizarBicicleta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
