import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DispoResultsComponent } from './dispo-results.component';

describe('DispoResultsComponent', () => {
  let component: DispoResultsComponent;
  let fixture: ComponentFixture<DispoResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DispoResultsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DispoResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
