import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModelInputs } from './model-inputs';

describe('ModelInputs', () => {
  let component: ModelInputs;
  let fixture: ComponentFixture<ModelInputs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModelInputs],
    }).compileComponents();

    fixture = TestBed.createComponent(ModelInputs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
