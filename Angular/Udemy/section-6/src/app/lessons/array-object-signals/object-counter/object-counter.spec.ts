import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ObjectCounter } from './object-counter';

describe('ObjectCounter', () => {
  let component: ObjectCounter;
  let fixture: ComponentFixture<ObjectCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ObjectCounter],
    }).compileComponents();

    fixture = TestBed.createComponent(ObjectCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
