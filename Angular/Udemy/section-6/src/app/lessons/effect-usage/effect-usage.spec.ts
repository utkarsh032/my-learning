import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EffectUsage } from './effect-usage';

describe('EffectUsage', () => {
  let component: EffectUsage;
  let fixture: ComponentFixture<EffectUsage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EffectUsage],
    }).compileComponents();

    fixture = TestBed.createComponent(EffectUsage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
