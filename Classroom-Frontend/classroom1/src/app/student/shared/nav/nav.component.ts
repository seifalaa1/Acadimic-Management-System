import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  standalone: false,
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent {
  roomId: any
  rooms: any[] = [];
    constructor(private global: GlobalService,private router:Router) {
      this.roomId = localStorage.getItem('roomId')
      console.log("bar ",this.roomId);
    }

  ngOnInit() {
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

 enterRoom(id: any) {
   localStorage.setItem("roomId", id);
   this.roomId=id
    this.global.roomId = id;
    console.log('Navigating to room:', id);
  }
}
