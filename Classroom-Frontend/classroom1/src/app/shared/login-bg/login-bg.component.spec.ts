import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginBgComponent } from './login-bg.component';

describe('LoginBgComponent', () => {
  let component: LoginBgComponent;
  let fixture: ComponentFixture<LoginBgComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoginBgComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginBgComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
