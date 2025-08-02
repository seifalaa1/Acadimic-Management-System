import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-index',
  standalone: false,
  templateUrl: './index.component.html',
  styleUrl: './index.component.css'
})
export class IndexComponent {
  constructor(public global: GlobalService ,private toastr:ToastrService) {
    this.global.navFlag = false
  }
  user: any
  rooms: any[] = [];
 ngOnInit() {
  const userData = localStorage.getItem('user');
  if (userData) {
    this.user = JSON.parse(userData);
    console.log(this.user);

  }

  this.global.studentRoom().subscribe({
    next: (res) => {
      this.rooms = res.data;
      console.log('Rooms API response:', this.rooms);
    },
    error: (err) => {
      console.error('Error fetching rooms:', err);
    }
  });
}

  joinRoom(roomId: string) {
  this.global.joinRoom(roomId).subscribe({
    next: (res) => {
      alert(res.message);
      this.toastr.success(res.message, 'Success');
      this.ngOnInit();
    },
    error: (err) => {
      alert(err.error?.message || "Join request failed");
    }
  });
}

  enterRoom(roomId: any) {
    localStorage.setItem("roomId",roomId)
    this.global.roomId = roomId
    console.log(roomId);

  }
}
