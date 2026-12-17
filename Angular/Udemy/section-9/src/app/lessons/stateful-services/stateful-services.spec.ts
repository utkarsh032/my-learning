import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatefulServices } from './stateful-services';

describe('StatefulServices', () => {
  let component: StatefulServices;
  let fixture: ComponentFixture<StatefulServices>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatefulServices],
    }).compileComponents();

    fixture = TestBed.createComponent(StatefulServices);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
