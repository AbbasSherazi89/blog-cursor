import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  isOpen = false;
  toggle() { this.isOpen = !this.isOpen; }

  dark = false;

  constructor() {
    const saved = localStorage.getItem('theme');
    this.dark = saved ? saved === 'dark' : window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.applyTheme();
  }

  toggleTheme(event: Event) {
    this.dark = (event.target as HTMLInputElement).checked;
    this.applyTheme();
  }

  private applyTheme() {
    const cls = document.documentElement.classList;
    if (this.dark) {
      cls.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      cls.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }
}
