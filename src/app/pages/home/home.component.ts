import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BlogService, BlogPost } from '../../services/blog.service';

@Component({
  selector: 'app-home',
  imports: [RouterLink, DatePipe, FormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  private blog = inject(BlogService);
  posts: BlogPost[] = this.blog.getAllPosts();
  searchQuery = '';
  pageSize = 6;
  visible = this.pageSize;

  get filteredPosts(): BlogPost[] {
    const q = this.searchQuery.trim().toLowerCase();
    if (!q) return this.posts;
    return this.posts.filter(p =>
      p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)
    );
  }

  get visiblePosts(): BlogPost[] {
    return this.filteredPosts.slice(0, this.visible);
  }

  get canLoadMore(): boolean {
    return this.visible < this.filteredPosts.length;
  }

  onSearchChange() {
    this.visible = this.pageSize; // reset pagination on new search
  }

  loadMore() {
    this.visible = Math.min(this.visible + this.pageSize, this.filteredPosts.length);
  }
}
