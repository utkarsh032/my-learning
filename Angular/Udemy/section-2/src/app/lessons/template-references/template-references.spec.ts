import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TemplateReferences } from './template-references';

describe('TemplateReferences', () => {
  let component: TemplateReferences;
  let fixture: ComponentFixture<TemplateReferences>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateReferences],
    }).compileComponents();

    fixture = TestBed.createComponent(TemplateReferences);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
