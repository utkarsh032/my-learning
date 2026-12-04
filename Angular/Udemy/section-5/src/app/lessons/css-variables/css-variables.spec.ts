import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CssVariables } from './css-variables';

describe('CssVariables', () => {
  let component: CssVariables;
  let fixture: ComponentFixture<CssVariables>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CssVariables],
    }).compileComponents();

    fixture = TestBed.createComponent(CssVariables);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
