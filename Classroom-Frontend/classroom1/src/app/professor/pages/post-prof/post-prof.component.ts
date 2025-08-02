import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { GlobalService } from '../../../services/global.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-post-prof',
  standalone: false,
  templateUrl: './post-prof.component.html',
  styleUrl: './post-prof.component.css'
})
export class PostProfComponent {
  constructor(private global: GlobalService, private route: ActivatedRoute) {
    console.log('PostProfComponent constructor called');
    this.global.navFlag=true
  }

  roomId: string = '';
  posts: any[] = [];
  isSubmitted = false;
  index: number | null = null;
  comments: { [postId: string]: any[] } = {};
  commentInputs: { [postId: string]: string } = {};


  form = new FormGroup({
    description: new FormControl('', [Validators.required])
  });

  ngOnInit(): void {

   this.route.paramMap.subscribe(params => {
    this.roomId = params.get('roomId')!;
    this.global.roomId = this.roomId;

    console.log('PostProfComponent loaded with roomId:', this.roomId);

    this.global.getPosts(this.roomId).subscribe({
  next: (res) => {
    this.posts = res.data;
    console.log(res);

    this.posts.forEach(post => {
      this.global.getComments(post._id).subscribe({
        next: (commentRes) => {
          this.comments[post._id] = commentRes.data;
        },
        error: (err) => console.error(err)
      });
    });
  },
  error: (err) => console.error(err)
});
  });
  }

  submitComment(postId: string) {
  const content = this.commentInputs[postId]?.trim();
  if (!content) return;

  const commentData = {
    content
  };

  this.global.addComment(postId, content).subscribe({
    next: (res) => {
      if (!this.comments[postId]) this.comments[postId] = [];
      this.comments[postId].push(res.data);
      this.commentInputs[postId] = '';
    },
    error: (err) => console.error('Error adding comment:', err)
  });
}

  get desc() {
    return this.form.controls.description;
  }

  showMenu(event: Event) {
    const target = event.target as HTMLElement;
    const parent = target.closest('.edit-icon');
    if (parent) {
      const menu = parent.querySelector('.menu') as HTMLElement;
      if (menu) {
        menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
      }
    }
  }

  editPost(i: number) {
    this.index = i;
    const currentPost = this.posts[i];
    this.form.patchValue({ description: currentPost.content });
  }

  updatePost() {
    if (this.form.valid && this.index !== null) {
      this.posts[this.index].content = this.form.value.description;
      console.log(this.posts[this.index].content);
      const postData = {
        content: this.posts[this.index].content
      }
      this.global.updatePost(this.posts[this.index]._id, postData).subscribe(
        {next: (res) => {
          console.log(res);
          this.isSubmitted = false;
        },
        error: (err) => {
          console.error('Error creating post:', err);
        }
      })
      this.index = null;
      this.form.reset();
    }
  }

  deletePost(i: number) {
    this.index = i
    const currPost = this.posts[this.index]
    this.global.deletePost(currPost._id).subscribe(
        {next: (res) => {
          console.log(res);
        },
        error: (err) => {
          console.error('Error Deleting post:', err);
        }
      })
    this.posts.splice(i, 1);
  }

  addPost() {
    this.isSubmitted = true;
    if (this.form.valid) {
      const postData = {
        content: this.form.value.description,
        type: 'announcement',
        attachments: []
      };

      this.global.createPost(this.roomId, postData).subscribe({
        next: (res) => {
          this.posts.unshift(res.data);
          this.form.reset();
          this.isSubmitted = false;
        },
        error: (err) => {
          console.error('Error creating post:', err);
        }
      });
    }
  }



}
