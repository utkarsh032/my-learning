import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildModelInput } from './child-model-input';

describe('ChildModelInput', () => {
  let component: ChildModelInput;
  let fixture: ComponentFixture<ChildModelInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildModelInput],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildModelInput);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
