import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-rooms',
  standalone: false,
  templateUrl: './rooms.component.html',
  styleUrl: './rooms.component.css'
})
export class RoomsComponent {
  rooms: any[] = [];
  loading = true;

  constructor(private global: GlobalService,private toastr:ToastrService) {}

  ngOnInit(): void {
    this.loadRooms();
  }

  loadRooms(): void {
    this.global.getAllRooms().subscribe({
      next: (data) => {
        this.rooms = data.data;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  deleteRoom(roomId: string): void {

      this.global.deleteRoom(roomId).subscribe({
        next: (res) => {
          this.rooms = this.rooms.filter(room => room._id !== roomId);
          this.toastr.success(res.message)
        },
        error: (err) => console.error(err)
      });

  }

  showDetails(room: any): void {
    alert(`Room : ${room.name}\n Term ${room.term}\nYear : ${room.course.year}`);
  }
}
