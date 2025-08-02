import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProfessorComponent } from './professor.component';
import { IndexProfComponent } from './pages/index-prof/index-prof.component';
import { MemberProfComponent } from './pages/member-prof/member-prof.component';
import { PostProfComponent } from './pages/post-prof/post-prof.component';
import { AssignmentComponent } from './pages/assignment/assignment.component';
import { AssignmentDashnoardComponent } from './pages/assignment-dashnoard/assignment-dashnoard.component';
import { StudentsRequestsComponent } from './pages/students-requests/students-requests.component';

const routes: Routes = [{ path: '', component: ProfessorComponent,children:[
  {path:'',component:IndexProfComponent},
  {path:'room/:roomId/members',component:MemberProfComponent},
  {path:'room/:roomId/posts', component: PostProfComponent},
  {path:'room/:roomId/assignments',component:AssignmentComponent},
  {path:'assignment/:id/dashboard',component:AssignmentDashnoardComponent},
  { path:'room/:roomId/requests', component: StudentsRequestsComponent },
  { path: '**', redirectTo: '' }
] }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfessorRoutingModule { }
