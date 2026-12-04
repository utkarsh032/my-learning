import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HostBox } from './host-box';

describe('HostBox', () => {
  let component: HostBox;
  let fixture: ComponentFixture<HostBox>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostBox],
    }).compileComponents();

    fixture = TestBed.createComponent(HostBox);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
