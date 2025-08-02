import { Component,OnInit  } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GlobalService } from '../../../services/global.service';

@Component({
  selector: 'app-assignment-dashnoard',
  standalone: false,
  templateUrl: './assignment-dashnoard.component.html',
  styleUrl: './assignment-dashnoard.component.css'
})
export class AssignmentDashnoardComponent {
 assignmentId:any;
  assignment: any;
  submitted: any[] = [];
  notSubmitted: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private global: GlobalService
  ) {}

  ngOnInit(): void {
    this.assignmentId = this.route.snapshot.paramMap.get('id')!;
    this.global.getAssignmentDashboard(this.assignmentId).subscribe({
      next: (res: any) => {
        console.log(res);

        this.assignment = res.assignment;
        this.submitted = res.submitted;
        this.notSubmitted = res.notSubmitted;
      },
      error: (err) => {
        console.error('Error loading dashboard:', err);
      }
    });
  }
baseUrl = 'http://localhost:5000';
  getFileUrl(filePath: string) {
    // window.location.href=`${this.baseUrl}${filePath}`
    console.log(`${this.baseUrl}/${filePath}`);
    return `${this.baseUrl}/${filePath}`
  // return filePath.startsWith('/') ? `${this.baseUrl}${filePath}` : `${this.baseUrl}/${filePath}`;
}
}
