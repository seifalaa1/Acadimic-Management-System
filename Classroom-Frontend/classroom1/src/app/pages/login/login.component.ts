import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GlobalService } from '../../services/global.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private router:Router,private global:GlobalService,private toaster: ToastrService) { }
  loginform = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required])
  })
  isSubmitted=false
  handleSubmit() {
    this.isSubmitted = true;
    if (this.loginform.valid) {
      this.global.login(this.loginform.value).subscribe(res => {
        console.log(res);
        this.toaster.success(res.message);
        localStorage.setItem("authorization", `Bearer ${res.token}`)
        localStorage.setItem("user", JSON.stringify(res.data))

        if (res.data.role === 'student') {
        this.router.navigateByUrl('/student');
      } else if (res.data.role === 'professor') {
        this.router.navigateByUrl('/professor');
      } else if (res.data.role === 'admin') {
        this.router.navigateByUrl('/admin');
      }

        this.loginform.reset();

      },
        err => {
          this.toaster.error(err.error.message);
          console.log(err.error);
        })
    }
  }

  get emailControl() {
    return this.loginform.controls.email;
  }
  get passControl() {
    return this.loginform.controls.password;
  }

}
