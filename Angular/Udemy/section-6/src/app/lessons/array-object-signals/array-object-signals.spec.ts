import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArrayObjectSignals } from './array-object-signals';

describe('ArrayObjectSignals', () => {
  let component: ArrayObjectSignals;
  let fixture: ComponentFixture<ArrayObjectSignals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArrayObjectSignals],
    }).compileComponents();

    fixture = TestBed.createComponent(ArrayObjectSignals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
