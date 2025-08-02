import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { CreateUserComponent } from './pages/create-user/create-user.component';
import { RoomsComponent } from './pages/rooms/rooms.component';
import { UsersComponent } from './pages/users/users.component';
import { CourseComponent } from './pages/course/course.component';

const routes: Routes = [
  {
    path: '', component: AdminComponent, children: [
    {path:'', component:CreateUserComponent},
    {path:'rooms', component:RoomsComponent},
    {path:'users', component:UsersComponent},
    {path:'course', component:CourseComponent},
  ] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
