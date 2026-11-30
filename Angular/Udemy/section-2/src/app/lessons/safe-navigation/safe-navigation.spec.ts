import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SafeNavigation } from './safe-navigation';

describe('SafeNavigation', () => {
  let component: SafeNavigation;
  let fixture: ComponentFixture<SafeNavigation>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SafeNavigation],
    }).compileComponents();

    fixture = TestBed.createComponent(SafeNavigation);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
