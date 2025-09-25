import { Injectable } from '@angular/core';

export type BlogPost = {
	title: string;
	slug: string;
	summary: string;
	date: string; // ISO string
	content: string; // simple HTML for demo
};

@Injectable({ providedIn: 'root' })
export class BlogService {
	private posts: BlogPost[] = [
		{
			title: 'Welcome to the Angular 19 Blog',
			slug: 'welcome-angular-19-blog',
			summary: 'A minimal blog built with Angular 19 standalone components.',
			date: '2025-09-01T00:00:00.000Z',
			content: '<p>This is a simple demo showing a home list and single post page.</p><p>It uses in-memory data and minimal styles.</p>'
		},
		{
			title: 'Design Goals',
			slug: 'design-goals',
			summary: 'Clean, responsive layout with minimal JavaScript.',
			date: '2025-09-05T00:00:00.000Z',
			content: '<p>The layout uses CSS grid and scales nicely on mobile and desktop.</p>'
		},
		{
			title: 'Routing with Slugs',
			slug: 'routing-with-slugs',
			summary: 'Each post is accessible by a human-readable slug.',
			date: '2025-09-10T00:00:00.000Z',
			content: '<p>Try navigating from the home page to a post and back.</p>'
		},
		{
			title: 'New Features in Angular 19',
			slug: 'angular-19-features',
			summary: 'Highlights of performance and DX improvements.',
			date: '2025-09-12T00:00:00.000Z',
			content: '<p>Angular 19 brings faster builds and simpler APIs.</p>'
		},
		{
			title: 'Styling with CSS Variables',
			slug: 'styling-with-css-variables',
			summary: 'Theme your app using custom properties.',
			date: '2025-09-13T00:00:00.000Z',
			content: '<p>Define variables in :root and switch themes with a class.</p>'
		},
		{
			title: 'Accessibility Basics',
			slug: 'accessibility-basics',
			summary: 'Simple steps to improve a11y today.',
			date: '2025-09-14T00:00:00.000Z',
			content: '<p>Use semantic HTML, focus states, and labels.</p>'
		},
		{
			title: 'Responsive Layouts with Grid',
			slug: 'responsive-layouts-with-grid',
			summary: 'CSS Grid powers clean and flexible layouts.',
			date: '2025-09-15T00:00:00.000Z',
			content: '<p>Grid makes multi-column cards trivial.</p>'
		},
		{
			title: 'Deploying Angular Apps',
			slug: 'deploying-angular-apps',
			summary: 'From dev server to production hosting.',
			date: '2025-09-16T00:00:00.000Z',
			content: '<p>Build artifacts and static hosting options.</p>'
		},
		{
			title: 'State Management Lite',
			slug: 'state-management-lite',
			summary: 'Keep it simple unless complexity demands more.',
			date: '2025-09-17T00:00:00.000Z',
			content: '<p>Start with services and signals before jumping to libs.</p>'
		},
		{
			title: 'Testing Components',
			slug: 'testing-components',
			summary: 'Quick tips for reliable specs.',
			date: '2025-09-18T00:00:00.000Z',
			content: '<p>Render, query, assert. Keep tests fast.</p>'
		},
		{
			title: 'Performance Budgets',
			slug: 'performance-budgets',
			summary: 'Guard against regressions with budgets.',
			date: '2025-09-19T00:00:00.000Z',
			content: '<p>Track bundle sizes and async split wisely.</p>'
		},
		{
			title: 'Image Optimization',
			slug: 'image-optimization',
			summary: 'Serve responsive images for speed.',
			date: '2025-09-20T00:00:00.000Z',
			content: '<p>Use modern formats and size appropriately.</p>'
		},
		{
			title: 'Dark Mode UX',
			slug: 'dark-mode-ux',
			summary: 'Make dark mode a first-class citizen.',
			date: '2025-09-21T00:00:00.000Z',
			content: '<p>Respect system preference and persist user choice.</p>'
		}
	];

	getAllPosts(): BlogPost[] {
		return this.posts
			.slice()
			.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
	}

	getPostBySlug(slug?: string): BlogPost | undefined {
		if (!slug) return undefined;
		return this.posts.find(p => p.slug === slug);
	}
}

