import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LetSyntax } from './let-syntax';

describe('LetSyntax', () => {
  let component: LetSyntax;
  let fixture: ComponentFixture<LetSyntax>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LetSyntax],
    }).compileComponents();

    fixture = TestBed.createComponent(LetSyntax);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
