import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EffectCleanup } from './effect-cleanup';

describe('EffectCleanup', () => {
  let component: EffectCleanup;
  let fixture: ComponentFixture<EffectCleanup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EffectCleanup],
    }).compileComponents();

    fixture = TestBed.createComponent(EffectCleanup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
