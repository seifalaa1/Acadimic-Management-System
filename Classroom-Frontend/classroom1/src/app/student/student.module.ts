import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { StudentRoutingModule } from './student-routing.module';
import { StudentComponent } from './student.component';
import { PostComponent } from './pages/post/post.component';
import { AssignmentComponent } from './pages/assignment/assignment.component';
import { MembersComponent } from './pages/members/members.component';
import { NavComponent } from './shared/nav/nav.component';
import { IndexComponent } from './pages/index/index.component';
import { SplineComponent } from './shared/spline/spline.component';
import { ToastrModule } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    StudentComponent,
    PostComponent,
    AssignmentComponent,
    MembersComponent,
    NavComponent,
    IndexComponent,
    SplineComponent
  ],
  imports: [
    CommonModule,
    StudentRoutingModule,
    ToastrModule,
    FormsModule,
  ]
  ,
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class StudentModule { }
