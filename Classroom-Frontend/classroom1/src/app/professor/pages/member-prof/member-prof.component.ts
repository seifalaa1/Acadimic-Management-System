import { Component, OnInit } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { ActivatedRoute } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-member-prof',
  standalone: false,
  templateUrl: './member-prof.component.html',
  styleUrl: './member-prof.component.css'
})
export class MemberProfComponent implements OnInit {
  inputValue: string = '';
  members: any[] = [];
  roomId: any;

  constructor(public global: GlobalService, private route: ActivatedRoute,private toastr: ToastrService) {
    this.global.navFlag = true;
  }

  ngOnInit() {
  this.route.paramMap.subscribe(params => {
    this.roomId = params.get('roomId');
    this.members = []; 
    this.getMembersFromBackend();
  });
}

 getMembersFromBackend() {
    this.global.getRoomMembers(this.roomId).subscribe({
      next: (data: any) => {
        this.members = [data.professor, ...data.students];
        console.log('Received members:', this.members);
      },
      error: (err) => console.error('Failed to load members', err)
    });
  }

  searchMember() {
  return this.members.filter(member => {
    const name = member.name && typeof member.name === 'string' ? member.name.toLowerCase() : '';
    const email = member.email && typeof member.email === 'string' ? member.email.toLowerCase() : '';
    const dept = member.dept && typeof member.dept === 'string' ? member.dept.toLowerCase() : '';

    return name.includes(this.inputValue.toLowerCase()) ||
           email.includes(this.inputValue.toLowerCase()) ||
           dept.includes(this.inputValue.toLowerCase());
  });
}

  deleteMember(index: number) {
    const memberId = this.searchMember()[index].id;
    this.global.deleteRoomMember(this.roomId, memberId).subscribe({
      next: (res) => {
        this.members = this.members.filter(m => m.id !== memberId);
        this.toastr.success(res.message)
      },
      error: (err) => {
        console.error('Failed to delete member', err);
      }
    });
  }
}
