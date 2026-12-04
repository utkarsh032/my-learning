import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HostStyling } from './host-styling';

describe('HostStyling', () => {
  let component: HostStyling;
  let fixture: ComponentFixture<HostStyling>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostStyling],
    }).compileComponents();

    fixture = TestBed.createComponent(HostStyling);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
