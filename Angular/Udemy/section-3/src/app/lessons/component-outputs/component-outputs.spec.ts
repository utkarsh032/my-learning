import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentOutputs } from './component-outputs';

describe('ComponentOutputs', () => {
  let component: ComponentOutputs;
  let fixture: ComponentFixture<ComponentOutputs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentOutputs],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentOutputs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
