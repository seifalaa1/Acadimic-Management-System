import { Component, Input } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bar',
  standalone: false,
  templateUrl: './bar.component.html',
  styleUrl: './bar.component.css'
})
export class BarComponent {
  roomId:any
  rooms :any[]=[]
  constructor(private global: GlobalService, private router: Router) {
    this.roomId = localStorage.getItem('roomId')


    console.log("bar ",this.roomId);
  }

  ngOnInit() {
    this.global.getProfessorRoom().subscribe({
      next: (res) => {
        this.rooms = res.data
        console.log("this side room",this.rooms);

      },
      error: (err) => {
        console.error('Error fetching rooms:', err);
      }
    })
  }

 enterRoom(id: any) {
    localStorage.setItem("roomId", id);
   this.global.roomId = id;
   this.roomId=id
    console.log('Navigating to room:', id);
  }

}
