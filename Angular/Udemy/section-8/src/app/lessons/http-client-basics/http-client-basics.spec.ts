import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientBasics } from './http-client-basics';

describe('HttpClientBasics', () => {
  let component: HttpClientBasics;
  let fixture: ComponentFixture<HttpClientBasics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientBasics],
    }).compileComponents();

    fixture = TestBed.createComponent(HttpClientBasics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
