import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ComponentStyling } from './component-styling';

describe('ComponentStyling', () => {
  let component: ComponentStyling;
  let fixture: ComponentFixture<ComponentStyling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComponentStyling],
    }).compileComponents();

    fixture = TestBed.createComponent(ComponentStyling);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
