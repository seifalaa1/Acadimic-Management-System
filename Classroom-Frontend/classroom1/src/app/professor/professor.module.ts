import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { ProfessorRoutingModule } from './professor-routing.module';
import { ProfessorComponent } from './professor.component';
import { IndexProfComponent } from './pages/index-prof/index-prof.component';
import { MemberProfComponent } from './pages/member-prof/member-prof.component';
import { BarComponent } from './shared/bar/bar.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PostProfComponent } from './pages/post-prof/post-prof.component';
import { AssignmentComponent } from './pages/assignment/assignment.component';
import { AssignmentDashnoardComponent } from './pages/assignment-dashnoard/assignment-dashnoard.component';
import { ToastrModule } from 'ngx-toastr';
import { StudentsRequestsComponent } from './pages/students-requests/students-requests.component';


@NgModule({
  declarations: [
    ProfessorComponent,
    IndexProfComponent,
    MemberProfComponent,
    BarComponent,
    PostProfComponent,
    AssignmentComponent,
    AssignmentDashnoardComponent,
    StudentsRequestsComponent
  ],
  imports: [
    CommonModule,
    ProfessorRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    ToastrModule
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ProfessorModule { }
