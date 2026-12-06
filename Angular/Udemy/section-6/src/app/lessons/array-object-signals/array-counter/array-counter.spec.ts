import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArrayCounter } from './array-counter';

describe('ArrayCounter', () => {
  let component: ArrayCounter;
  let fixture: ComponentFixture<ArrayCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArrayCounter],
    }).compileComponents();

    fixture = TestBed.createComponent(ArrayCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
