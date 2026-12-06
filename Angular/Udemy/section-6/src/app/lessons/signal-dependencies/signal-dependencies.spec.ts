import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignalDependencies } from './signal-dependencies';

describe('SignalDependencies', () => {
  let component: SignalDependencies;
  let fixture: ComponentFixture<SignalDependencies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SignalDependencies],
    }).compileComponents();

    fixture = TestBed.createComponent(SignalDependencies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
