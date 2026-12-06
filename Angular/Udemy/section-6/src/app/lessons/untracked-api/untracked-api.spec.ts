import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UntrackedApi } from './untracked-api';

describe('UntrackedApi', () => {
  let component: UntrackedApi;
  let fixture: ComponentFixture<UntrackedApi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UntrackedApi],
    }).compileComponents();

    fixture = TestBed.createComponent(UntrackedApi);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
