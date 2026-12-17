import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatelessServices } from './stateless-services';

describe('StatelessServices', () => {
  let component: StatelessServices;
  let fixture: ComponentFixture<StatelessServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatelessServices],
    }).compileComponents();

    fixture = TestBed.createComponent(StatelessServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
