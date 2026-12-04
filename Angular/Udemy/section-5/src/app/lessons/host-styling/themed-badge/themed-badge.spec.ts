import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ThemedBadge } from './themed-badge';

describe('ThemedBadge', () => {
  let component: ThemedBadge;
  let fixture: ComponentFixture<ThemedBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ThemedBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(ThemedBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
