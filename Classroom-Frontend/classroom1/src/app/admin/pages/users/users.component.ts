import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent {
users: any[] = [];
  editingUser: any = null;
  updatedUserData: any = {};
  loading = true;

  constructor(private global: GlobalService) {}

  ngOnInit(): void {
    this.fetchUsers();
  }

  fetchUsers(): void {
    this.global.getAllUsers().subscribe({
      next: (res) => {
        this.users = res.users;
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  startEdit(user: any): void {
    this.editingUser = user;
    this.updatedUserData = { ...user };
  }

  saveChanges(): void {
    this.global.updateUser(this.editingUser._id, this.updatedUserData).subscribe({
      next: () => {
        this.fetchUsers();
        this.editingUser = null;
      },
      error: (err) => console.error(err)
    });
  }

  cancelEdit(): void {
    this.editingUser = null;
  }

  deleteUser(id: string): void {
    if (confirm("are you sure ")) {
      this.global.deleteUser(id).subscribe({
        next: () => this.fetchUsers(),
        error: (err) => console.error(err)
      });
    }
  }

  searchText: string = '';
sortOrder: 'newest' | 'oldest' = 'newest';

get filteredUsers() {
  let filtered = this.users.filter(user =>
    user.firstname.toLowerCase().includes(this.searchText.toLowerCase()) ||
    user.lastname.toLowerCase().includes(this.searchText.toLowerCase()) ||
    user.email.toLowerCase().includes(this.searchText.toLowerCase())
  );

  if (this.sortOrder === 'newest') {
    filtered = filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } else {
    filtered = filtered.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }
  return filtered;
}

}
