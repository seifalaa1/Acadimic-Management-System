import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-course',
  standalone: false,
  templateUrl: './course.component.html',
  styleUrl: './course.component.css'
})
export class CourseComponent {
  courseForm: FormGroup;
  isSubmitted = false;
  message = '';

  constructor(private fb: FormBuilder, private global: GlobalService) {
    this.courseForm = this.fb.group({
      name: ['', Validators.required],
      dep: ['', Validators.required],
      year: ['', Validators.required],
      term: ['', Validators.required],
      professorUsername: ['', Validators.required]
    });
  }

  onSubmit() {
    this.isSubmitted = true;
    if (this.courseForm.invalid) return;

    this.global.createCourse(this.courseForm.value).subscribe({
      next: (res) => {
        this.message = 'Course created successfully!';
        this.courseForm.reset();
        this.isSubmitted = false;
      },
      error: (err) => {
        console.error(err);
        this.message = err.error.message || 'Error creating course';
      }
    });
  }
}
