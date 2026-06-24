import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarBicleta } from './listar-bicleta';

describe('ListarBicleta', () => {
  let component: ListarBicleta;
  let fixture: ComponentFixture<ListarBicleta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarBicleta],
    }).compileComponents();

    fixture = TestBed.createComponent(ListarBicleta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
