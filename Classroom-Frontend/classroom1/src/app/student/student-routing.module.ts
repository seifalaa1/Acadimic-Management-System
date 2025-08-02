import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StudentComponent } from './student.component';
import { PostComponent } from './pages/post/post.component';
import { AssignmentComponent } from './pages/assignment/assignment.component';
import { MembersComponent } from './pages/members/members.component';
import { IndexComponent } from './pages/index/index.component';

const routes: Routes = [
  {
    path: '', component: StudentComponent, children: [
      { path:'',component:IndexComponent},
      { path: 'room/:roomId/posts', component: PostComponent },
      { path: 'room/:roomId/assignments', component: AssignmentComponent },
      { path: 'room/:roomId/members', component: MembersComponent },
  ] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class StudentRoutingModule { }
