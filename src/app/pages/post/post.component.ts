import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DatePipe } from '@angular/common';
import { BlogService, BlogPost } from '../../services/blog.service';

@Component({
  selector: 'app-post',
  imports: [DatePipe],
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss'
})
export class PostComponent {
  private route = inject(ActivatedRoute);
  private blog = inject(BlogService);
  post: BlogPost | undefined = this.blog.getPostBySlug(this.route.snapshot.paramMap.get('slug') ?? undefined);
}
