import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DispoFormComponent } from './dispo-form.component';

describe('DispoFormComponent', () => {
  let component: DispoFormComponent;
  let fixture: ComponentFixture<DispoFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DispoFormComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DispoFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
