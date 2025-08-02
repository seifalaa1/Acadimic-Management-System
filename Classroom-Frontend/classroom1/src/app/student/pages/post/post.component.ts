import { Component } from '@angular/core';
import { GlobalService } from '../../../services/global.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-post',
  standalone: false,
  templateUrl: './post.component.html',
  styleUrl: './post.component.css'
})
export class PostComponent {
  constructor(private route: ActivatedRoute, private global: GlobalService) {
  this.global.navFlag=true

  }
  roomId: string='';
  posts: any[] = []
  comments: { [key: string]: any[] } = {};
  commentInputs: { [key: string]: string } = {};
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.roomId = params.get('roomId')!;
      this.global.roomId = this.roomId;

      this.global.getPosts(this.roomId).subscribe({
        next: (res) => {
          this.posts = res.data;
          this.posts.forEach(post => this.loadComments(post._id));
        },
        error: (err) => console.error(err)
      });
    });
  }

  loadComments(postId: string): void {
    this.global.getComments(postId).subscribe({
      next: (res) => {
        this.comments[postId] = res.data;
      },
      error: (err) => console.error(err)
    });
  }

  submitComment(postId: string): void {
    const content = this.commentInputs[postId];
    if (!content?.trim()) return;

    this.global.addComment(postId, content).subscribe({
      next: () => {
        this.commentInputs[postId] = '';
        this.loadComments(postId);
      },
      error: (err) => console.error(err)
    });
  }
}
