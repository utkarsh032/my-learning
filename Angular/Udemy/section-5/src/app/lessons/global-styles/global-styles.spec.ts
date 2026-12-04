import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GlobalStyles } from './global-styles';

describe('GlobalStyles', () => {
  let component: GlobalStyles;
  let fixture: ComponentFixture<GlobalStyles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GlobalStyles],
    }).compileComponents();

    fixture = TestBed.createComponent(GlobalStyles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
