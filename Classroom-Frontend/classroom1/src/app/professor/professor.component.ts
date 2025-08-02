import { Component } from '@angular/core';
import { GlobalService } from '../services/global.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-professor',
  standalone: false,
  templateUrl: './professor.component.html',
  styleUrl: './professor.component.css'
})
export class ProfessorComponent {
   roomId:any;
  constructor(
    private route: ActivatedRoute,
    public global: GlobalService
  ) {}
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const id = params.get('roomId');
      console.log("prof ",id);

      if (id) this.roomId = id;
    });
  }
}
