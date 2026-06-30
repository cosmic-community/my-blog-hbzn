# Prachha Journal

![App Preview](https://imgix.cosmicjs.com/efb14f20-744b-11f1-a87f-d72293b1048a-autopilot-photo-1551836022-deb4988cc6c0-1782800491754.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern, and responsive blog built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Inspired by the elegant aesthetic of Prachha Jewels, this creative journal showcases posts, authors, and categories with refined typography, generous whitespace, and a luxurious gold-accented design.

## Features

- ✨ Elegant, luxury-inspired homepage with featured posts
- 📝 Individual blog post pages with rich content
- 👤 Author profile pages with bios and their posts
- 🏷️ Category pages to browse posts by topic
- 📱 Fully responsive design for all devices
- ⚡ Server-side rendering with Next.js 16 App Router
- 🎨 Refined typography using Playfair Display + Inter
- 🔍 SEO-optimized with proper metadata

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a43601deef00fdac9d0d6a6&clone_repository=6a436117eef00fdac9d0d6d6)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a blog with posts (including featured images, content, and tags), authors, and categories.
>
> User instructions: A blog with posts, authors, and categories"

### Code Generation Prompt

> Build a Next.js application for a creative portfolio called "My Blog". The content is managed in Cosmic CMS with the following object types: authors, categories, posts. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: A blog with posts, authors, and categories. Use the design style, layout, and content structure from https://prachha.com/ as inspiration.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) or Node.js 18+
- A Cosmic account with a bucket containing `authors`, `categories`, and `posts` object types

### Installation

1. Clone this repository
2. Install dependencies:
   ```bash
   bun install
   ```
3. Set up environment variables (these are provided automatically when deploying via Cosmic):
   ```
   COSMIC_BUCKET_SLUG=your-bucket-slug
   COSMIC_READ_KEY=your-read-key
   COSMIC_WRITE_KEY=your-write-key
   ```
4. Run the development server:
   ```bash
   bun run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000)

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all posts with author and category data
const { objects: posts } = await cosmic.objects
  .find({ type: 'posts' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single post by slug
const { object: post } = await cosmic.objects
  .findOne({ type: 'posts', slug: 'my-post' })
  .depth(1)
```

## Cosmic CMS Integration

This application integrates with [Cosmic](https://www.cosmicjs.com/docs) using the official `@cosmicjs/sdk`. All data fetching happens server-side in Server Components, keeping your API keys secure. The app uses the `depth` parameter to fetch connected objects (authors and categories) in a single query.

## Deployment Options

### Vercel
1. Push your code to GitHub
2. Import the project into Vercel
3. Add your environment variables (`COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, `COSMIC_WRITE_KEY`)
4. Deploy

### Netlify
1. Connect your repository to Netlify
2. Set build command to `bun run build`
3. Add your environment variables
4. Deploy

<!-- README_END -->