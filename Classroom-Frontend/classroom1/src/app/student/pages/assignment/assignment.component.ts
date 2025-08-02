import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { ToastrService } from 'ngx-toastr';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-assignment',
  standalone: false,
  templateUrl: './assignment.component.html',
  styleUrl: './assignment.component.css'
})
export class AssignmentComponent {
  roomId: any;
  assignments: any[] = [];
  activeFormIndex: number | null = null;
  submissionText: string = '';
  selectedFile: File | null = null;
  submissions: any[] = [];

  constructor(private global:GlobalService,private toastr:ToastrService,private route:ActivatedRoute){}
    ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    this.roomId = params.get('roomId');
    console.log("assign ", this.roomId);
    this.loadAssignments();
    this.loadSubmissions();
  });
}

  loadSubmissions() {
    const student = JSON.parse(localStorage.getItem('user') || '{}');
    console.log(student._id)

  this.global.getSubmissionsByStudent(student._id).subscribe({
    next: (res) => {
      this.submissions = res.data;
    },
    error: (err) => console.error(err)
  });
}
isSubmitted(assignmentId: string): boolean {
  return this.submissions.some(s => s.assignment._id === assignmentId);
}
isPastDeadline(dueDate: string): boolean {
  return new Date(dueDate) < new Date();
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

  openForm(index: number) {
    this.activeFormIndex = index;
    this.submissionText = '';
    this.selectedFile = null;
  }

  closeForm() {
    this.activeFormIndex = null;
    this.submissionText = '';
    this.selectedFile = null;
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  submitAssignment(assignmentId: string) {
    if (!this.submissionText.trim() && !this.selectedFile) {
    this.toastr.error('Please provide either text or a file before submitting.');
    return;
  }
    const formData = new FormData();
    formData.append('assignmentId', assignmentId);
    formData.append('text', this.submissionText);
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    this.global.submitAssignment(formData).subscribe({
      next: (res) => {
        this.toastr.success(res.message)
        this.closeForm();
        console.log(this.submissions)
        this.loadSubmissions();
      },
      error: (err) => {
        console.error(err);
        this.toastr.error(err.error.message)
      }
    });
  }

}
