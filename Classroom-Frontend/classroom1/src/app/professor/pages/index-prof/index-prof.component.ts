import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-index-prof',
  standalone: false,
  templateUrl: './index-prof.component.html',
  styleUrl: './index-prof.component.css'
})
export class IndexProfComponent {
constructor(private global:GlobalService,private http:HttpClient,private route:Router){
  this.global.navFlag=false
  }
  user: any
  rooms: any[] = [];
  ngOnInit() {
    const userData = localStorage.getItem('user')
    if (userData) {
      setTimeout(() => {
      this.user = JSON.parse(userData);
    });
    }

    this.global.getProfessorRoom().subscribe({
      next: (res) => {
        this.rooms = res.data;
        console.log('Professor Rooms:', this.rooms);
      },
      error: (err) => {
        console.error('Error fetching rooms:', err);
      }
    });


  }
  enterRoom(roomId: any) {
    localStorage.setItem("roomId",roomId)
    this.global.roomId = roomId
    console.log(roomId);

  }
  logout() {
    localStorage.removeItem('authorization')
    localStorage.removeItem('roomId')
    localStorage.removeItem('user')
    this.route.navigateByUrl('/login')
  }
}
