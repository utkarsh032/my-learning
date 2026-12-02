import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OnStatus } from './on-status';

describe('OnStatus', () => {
  let component: OnStatus;
  let fixture: ComponentFixture<OnStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OnStatus],
    }).compileComponents();

    fixture = TestBed.createComponent(OnStatus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
