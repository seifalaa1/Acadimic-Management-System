import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  constructor( private http:HttpClient) { }
  Api = "http://localhost:5000/api";
  roomId:any
  createUser(body:any):Observable<any>{
    return this.http.post(`${this.Api}/auth/admin/create-user`,body)
  }

  login(body:any):Observable<any>{
    return this.http.post(`${this.Api}/auth/login`,body)
  }

  studentRoom(): Observable<any> {
  const token = localStorage.getItem('authorization');
  return this.http.get(`${this.Api}/rooms/student-all-rooms`, {
    headers: {
      Authorization: token || ''
    }
  });
}

  joinRoom(roomId: string):Observable<any> {
  return this.http.post(`${this.Api}/rooms/${roomId}/join`,{});
  }

  getRoomDetails(id: any) {
  return this.http.get<{room: any; message: string, data: any}>(`${this.Api}/users/room/${id}`);
  }

  getPosts(roomId:any): Observable<any>{
    return this.http.get(`${this.Api}/posts/room/${roomId}/posts`)
  }

  getProfessorRoom(): Observable<any> {
    return this.http.get(`${this.Api}/rooms/professor/rooms`)
  }

  createPost(roomId: string, postData: any) {
  const token = localStorage.getItem('token');
  return this.http.post<any>(
    `${this.Api}/posts/room/${roomId}/post`,
    postData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
  }

  updatePost(postId: string, updatedData: any) {
  const token = localStorage.getItem('token');
  return this.http.put<any>(
    `${this.Api}/posts/${postId}`,
    updatedData,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}

deletePost(postId: string) {
  const token = localStorage.getItem('token');
  return this.http.delete<any>(
    `${this.Api}/posts/${postId}`,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}

getAssignmentsByRoom(roomId: string) {
  return this.http.get<any>(`${this.Api}/assignments/room/${roomId}`);
}

createAssignment(data: any) {
  return this.http.post<any>(`${this.Api}/assignments/create-assign`, data);
}

deleteAssignment(id: string) {
    return this.http.delete(`${this.Api}/assignments/${id}`);
}

updateAssignment(id: string, data: any) {
    return this.http.put(`${this.Api}/assignments/${id}`, data);
}

submitAssignment(data: FormData) {
  return this.http.post<any>(`${this.Api}/submissions`, data);
  }

  getSubmissionsByStudent(studentId: any) {
  return this.http.get<any>(`${this.Api}/submissions/student/${studentId}`);
}

getAssignmentDashboard(assignmentId: any):Observable<any> {
    return this.http.get(`${this.Api}/assignments/dashboard/${assignmentId}`);
  }

getJoinRequests(roomId: any): Observable<any> {
    return this.http.get(`${this.Api}/rooms/${roomId}/join-requests`);
  }

   approveJoinRequest(roomId: any, studentId: any): Observable<any> {
    return this.http.post(`${this.Api}/rooms/${roomId}/approve/${studentId}`, {});
  }

rejectJoinRequest(roomId: any, studentId: any) {
  return this.http.post(`${this.Api}/rooms/${roomId}/reject-request`, { studentId });
}

  getRoomMembers(roomId: any) {
    return this.http.get<any[]>(`${this.Api}/rooms/${roomId}/users`);
  }

  deleteRoomMember(roomId: any, memberId: any):Observable<any> {
    return this.http.delete(`${this.Api}/rooms/${roomId}/members/${memberId}`);
  }

  getAllRooms(): Observable<any> {
    return this.http.get(`${this.Api}/rooms/allRooms`);
  }

  deleteRoom(roomId: string): Observable<any> {
    return this.http.delete(`${this.Api}/rooms/deleteRoom/${roomId}`);
  }

  getAllUsers(): Observable<any> {
    return this.http.get(`${this.Api}/users/all`);
  }

  updateUser(id: string, data: any): Observable<any> {
    return this.http.put(`${this.Api}/users/updateUser/${id}`, data);
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.Api}/users/deleteUser/${id}`);
  }


addComment(postId: string, content: string): Observable<any> {
  const token = localStorage.getItem('token');
  return this.http.post(
    `${this.Api}/posts/${postId}/comments`,
    { content },
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
}

getComments(postId: string): Observable<any> {
  const token = localStorage.getItem('token');
  return this.http.get(`${this.Api}/posts/${postId}/comments`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}


 createCourse(data: any): Observable<any> {
    return this.http.post(`${this.Api}/courses/create-course`, data);
  }

  updateCourse(id: string, data: any): Observable<any> {
    return this.http.put(`${this.Api}/courses/update-course/${id}`, data);
  }
  navFlag=true
}
