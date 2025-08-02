import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostProfComponent } from './post-prof.component';

describe('PostProfComponent', () => {
  let component: PostProfComponent;
  let fixture: ComponentFixture<PostProfComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PostProfComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostProfComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
