import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewChildQuery } from './view-child-query';

describe('ViewChildQuery', () => {
  let component: ViewChildQuery;
  let fixture: ComponentFixture<ViewChildQuery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewChildQuery],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewChildQuery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
