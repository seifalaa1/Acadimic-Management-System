import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MemberProfComponent } from './member-prof.component';

describe('MemberProfComponent', () => {
  let component: MemberProfComponent;
  let fixture: ComponentFixture<MemberProfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MemberProfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MemberProfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
