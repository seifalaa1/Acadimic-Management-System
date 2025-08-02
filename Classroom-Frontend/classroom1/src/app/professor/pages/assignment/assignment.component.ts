import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { GlobalService } from '../../../services/global.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrModule, ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-assignment',
  standalone: false,
  templateUrl: './assignment.component.html',
  styleUrl: './assignment.component.css'
})
export class AssignmentComponent {

  showMenu(event: Event) {
    const target = event.target as HTMLElement;
    const parent = target.closest('.edit-icon');

    if (parent) {
      const menu = parent.querySelector('.menu') as HTMLElement;
      if (menu) {
        menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
      }
    }
  }

  assignments: any[] = [];
  roomId:any;
  minDateTime: string = '';

  // Add Form
  form!: FormGroup;
editedAssignment: any = {};
newAssignment: any = {
  title: '',
  date: '',
  description: ''
};
  isSubmitted = false;

  constructor(
    private global: GlobalService,
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private toastr:ToastrService
  ) {}

 ngOnInit(): void {
  const now = new Date();
  this.minDateTime = this.formatDateToInputValue(now);

  this.route.paramMap.subscribe(params => {
    this.roomId = params.get('roomId');
    this.loadAssignments();
  });

  this.form = this.fb.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    date: ['', Validators.required]
  });
}

  formatDateToInputValue(date: Date): string {
  const pad = (n: number) => n < 10 ? '0' + n : n;

  const yyyy = date.getFullYear();
  const MM = pad(date.getMonth() + 1);
  const dd = pad(date.getDate());
  const hh = pad(date.getHours());
  const mm = pad(date.getMinutes());

  return `${yyyy}-${MM}-${dd}T${hh}:${mm}`;
}


  get getTitle() {
    return this.form.controls['title'];
  }

  get getDate() {
    return this.form.controls['date'];
  }

  get getDesc() {
    return this.form.controls['description'];
  }

  openEditModal(index: number) {
  this.editedAssignment = { ...this.assignments[index] };
}

updateAssignment() {
  this.global.updateAssignment(this.editedAssignment._id, this.editedAssignment).subscribe(
    {
      next: (res) => {
        this.toastr.success("Assignment Updated Successfully")
        this.loadAssignments();
      }
    });
}

deleteAssignment(index: number) {
  const id = this.assignments[index]._id;
  if (confirm('Are you sure you want to delete this assignment?')) {
    this.global.deleteAssignment(id).subscribe(() => {
      this.assignments.splice(index, 1);
    });
  }
}

  loadAssignments() {
    this.global.getAssignmentsByRoom(this.roomId).subscribe({
      next: (res) => {
        this.assignments = res.data
        console.log(res)
      }
      ,
      error: (err) => console.error(err)
    });
  }

  addAssignment() {
    this.isSubmitted = true;

    if (this.form.invalid) return;

    const payload = {
      title: this.newAssignment.title,
      description: this.newAssignment.description,
      dueDate: this.newAssignment.date,
      roomId: this.roomId
    };

    this.global.createAssignment(payload).subscribe({
      next: res => {
        this.loadAssignments();
        this.toastr.success(res.message)
        this.form.reset();
        this.isSubmitted = false;

      },
      error: err => console.error(err)
    });
  }


}
