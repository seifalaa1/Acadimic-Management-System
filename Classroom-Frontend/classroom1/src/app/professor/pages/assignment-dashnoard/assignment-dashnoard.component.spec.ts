import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignmentDashnoardComponent } from './assignment-dashnoard.component';

describe('AssignmentDashnoardComponent', () => {
  let component: AssignmentDashnoardComponent;
  let fixture: ComponentFixture<AssignmentDashnoardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssignmentDashnoardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignmentDashnoardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
