import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthControls } from './auth-controls';

describe('AuthControls', () => {
  let component: AuthControls;
  let fixture: ComponentFixture<AuthControls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthControls],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthControls);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
