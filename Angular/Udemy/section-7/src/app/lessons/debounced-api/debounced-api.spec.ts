import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DebouncedApi } from './debounced-api';

describe('DebouncedApi', () => {
  let component: DebouncedApi;
  let fixture: ComponentFixture<DebouncedApi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DebouncedApi],
    }).compileComponents();

    fixture = TestBed.createComponent(DebouncedApi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
