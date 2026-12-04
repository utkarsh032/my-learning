import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InnerText } from './inner-text';

describe('InnerText', () => {
  let component: InnerText;
  let fixture: ComponentFixture<InnerText>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InnerText],
    }).compileComponents();

    fixture = TestBed.createComponent(InnerText);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
