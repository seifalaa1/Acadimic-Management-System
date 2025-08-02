import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndexProfComponent } from './index-prof.component';

describe('IndexProfComponent', () => {
  let component: IndexProfComponent;
  let fixture: ComponentFixture<IndexProfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IndexProfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndexProfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
