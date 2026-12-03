import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoubleNumber } from './double-number';

describe('DoubleNumber', () => {
  let component: DoubleNumber;
  let fixture: ComponentFixture<DoubleNumber>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoubleNumber],
    }).compileComponents();

    fixture = TestBed.createComponent(DoubleNumber);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
