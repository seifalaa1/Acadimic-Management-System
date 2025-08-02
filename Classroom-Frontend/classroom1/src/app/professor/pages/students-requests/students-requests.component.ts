import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-students-requests',
  standalone: false,
  templateUrl: './students-requests.component.html',
  styleUrl: './students-requests.component.css'
})
export class StudentsRequestsComponent {
 roomId: string = '';
  roomName: string = '';
  courseName: string = '';
  joinRequests: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private global: GlobalService,
    private toastr:ToastrService
  ) {}

  ngOnInit(): void {
    this.roomId = this.route.snapshot.paramMap.get('roomId')!;
    this.loadRequests();
  }

  loadRequests(): void {
    this.global.getJoinRequests(this.roomId).subscribe({
      next: (res) => {
        this.joinRequests = res.joinRequests;
        this.roomName = res.roomName;
        this.courseName = res.courseName;
      },
      error: (err) => {
        console.error('Failed to load join requests:', err);
      }
    });
  }

  approve(studentId: any): void {
    this.global.approveJoinRequest(this.roomId, studentId).subscribe({
      next: (res) => {
        this.joinRequests = this.joinRequests.filter(s => s.studentId !== studentId);
        this.toastr.success(res.message)
      },
      error: (err) => {
        console.error('Failed to approve request:', err);
      }
    });
  }

  reject(studentId: any): void {
  this.global.rejectJoinRequest(this.roomId, studentId).subscribe({
    next: () => {
      this.joinRequests = this.joinRequests.filter(s => s.studentId !== studentId);
    },
    error: (err) => {
      console.error('Failed to reject request:', err);
    }
  });
}

}
