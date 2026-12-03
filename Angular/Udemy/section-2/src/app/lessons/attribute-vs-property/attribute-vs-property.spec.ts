import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AttributeVsProperty } from './attribute-vs-property';

describe('AttributeVsProperty', () => {
  let component: AttributeVsProperty;
  let fixture: ComponentFixture<AttributeVsProperty>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AttributeVsProperty],
    }).compileComponents();

    fixture = TestBed.createComponent(AttributeVsProperty);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
