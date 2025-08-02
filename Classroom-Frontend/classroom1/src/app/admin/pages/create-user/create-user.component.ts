import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GlobalService } from '../../../services/global.service';
import { ToastrService } from 'ngx-toastr';
import { distinctUntilChanged } from 'rxjs/operators'; // Import distinctUntilChanged

@Component({
  selector: 'app-create-user',
  standalone: false,
  templateUrl: './create-user.component.html',
  styleUrl: './create-user.component.css'
})
export class CreateUserComponent {

  constructor(private global: GlobalService, private toaster: ToastrService) { }

  form = new FormGroup({
    firstname: new FormControl("", [Validators.required]),
    lastname: new FormControl("", [Validators.required]),
    email: new FormControl("", [Validators.required, Validators.email]),
    code: new FormControl("", []),
    role: new FormControl("", [Validators.required]),
    dep: new FormControl(""),
    GPA: new FormControl(""),
    year: new FormControl(""),
    password: new FormControl('')
  });

  depVis = false;
  pasVis = false;
  depYearVis = false;
  yearVis = false;
  GPAVis = false;

  ngOnInit() {

    this.form.get('role')?.valueChanges.pipe(distinctUntilChanged()).subscribe(value => {
      this.depVis = value === "student";
      this.pasVis = value === "professor" || value === "admin";
      this.yearVis = value === "student";
      if (this.depVis) {
        this.form.get('dep')?.setValue('General');
      }

      const passwordControl = this.form.controls.password;
      if (this.pasVis) {
        passwordControl?.setValidators([Validators.required, Validators.minLength(8)]);
      } else {
        passwordControl?.clearValidators();
        passwordControl?.setValue('');
      }
      passwordControl?.updateValueAndValidity();
    });


    this.form.get('year')?.valueChanges.pipe(distinctUntilChanged()).subscribe(value => {
      const yearControl = this.form.controls.year;
      const GPAControl = this.form.controls.GPA;

      if (this.yearVis) {
        if (value && parseInt(value) > 2) {
          this.depYearVis = true;
          yearControl.setValidators([Validators.required]);
        } else {
          this.depYearVis = false;
          yearControl.clearValidators();
          yearControl.setValue(value);
        }


        if (value && parseInt(value) >= 2) {
          this.GPAVis = true;
          GPAControl.setValidators([Validators.required]);
        } else{
          this.GPAVis = false;
          GPAControl.clearValidators();
          GPAControl.setValue('');
        }
        yearControl.updateValueAndValidity();
        GPAControl.updateValueAndValidity();
      } else {

        yearControl.clearValidators();
        yearControl.setValue('');
        yearControl.updateValueAndValidity();


        GPAControl.clearValidators();
        GPAControl.setValue('');
        GPAControl.updateValueAndValidity();
      }
    });
  }

  isSubmited = false;
  handleSubmit() {
    this.isSubmited = true;
    if (this.form.valid) {
      console.log(this.form);
      this.global.createUser(this.form.value).subscribe(res => {
        console.log(res);
        this.toaster.success(res.message);
        this.form.reset();
      },
        err => {
          this.toaster.error(err.error.message);
          console.log(err.error);
        });
    }
  }
}
