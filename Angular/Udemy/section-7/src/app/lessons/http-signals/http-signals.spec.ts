import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpSignals } from './http-signals';

describe('HttpSignals', () => {
  let component: HttpSignals;
  let fixture: ComponentFixture<HttpSignals>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpSignals],
    }).compileComponents();

    fixture = TestBed.createComponent(HttpSignals);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
