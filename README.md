# My Portfolio

![App Preview](https://imgix.cosmicjs.com/9e5cdb00-26ce-11f1-9754-d7196a81e564-autopilot-photo-1504608524841-42fe6f032b4b-1774280428704.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A stunning, modern developer portfolio built with **Next.js 16** and powered by **[Cosmic](https://www.cosmicjs.com)** CMS. Showcase your projects, skills, and work experience with a beautifully designed, responsive dark-themed layout.

## Features

- 🏠 **Hero Section** with animated gradient text and call-to-action buttons
- 🚀 **Projects Page** with filterable grid, tech stack tags, live URLs, and GitHub links
- 💼 **Work Experience Timeline** with company logos and role descriptions
- ⚙️ **Skills Dashboard** with categorized skills and proficiency indicators
- 📱 **Fully Responsive** design optimized for all screen sizes
- ⚡ **Server-Side Rendering** with Next.js 16 App Router for blazing-fast performance
- 🎨 **Dark Theme** with glassmorphism effects and smooth animations
- 🔗 **Dynamic Content** powered by Cosmic CMS

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=69c15ea0ec4fb678371065b2&clone_repository=69c15fe1ec4fb678371065e7)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a developer portfolio with projects (including screenshots, tech stack, and live URLs), skills, and work experience."

### Code Generation Prompt

> "Build a Next.js application for a creative portfolio called 'My Portfolio'. The content is managed in Cosmic CMS with the following object types: projects, work-experience, skills. Create a beautiful, modern, responsive design with a homepage and pages for each content type."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Next.js 16](https://nextjs.org/) - React framework with App Router
- [React 19](https://react.dev/) - UI library
- [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- [Tailwind CSS 3](https://tailwindcss.com/) - Utility-first CSS framework
- [Cosmic](https://www.cosmicjs.com/docs) - Headless CMS for content management

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A [Cosmic](https://www.cosmicjs.com) account with your portfolio content

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd my-portfolio
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
Create a `.env.local` file with:
```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:
```bash
bun dev
```

Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## Cosmic SDK Examples

### Fetching Projects
```typescript
import { cosmic } from '@/lib/cosmic'

const { objects: projects } = await cosmic.objects
  .find({ type: 'projects' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Skills by Category
```typescript
const { objects: skills } = await cosmic.objects
  .find({ type: 'skills' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Work Experience
```typescript
const { objects: experience } = await cosmic.objects
  .find({ type: 'work-experience' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This portfolio uses three content types from Cosmic:

| Object Type | Description | Key Metafields |
|------------|-------------|----------------|
| **Projects** | Portfolio projects | description, screenshot, tech_stack, live_url, github_url, featured |
| **Work Experience** | Career history | company, role, start_date, end_date, description, company_logo |
| **Skills** | Technical skills | category, proficiency, icon |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Add your environment variables (COSMIC_BUCKET_SLUG, COSMIC_READ_KEY, COSMIC_WRITE_KEY)
4. Deploy!

### Netlify

1. Push your code to GitHub
2. Import your repository on [Netlify](https://netlify.com)
3. Set build command to `bun run build`
4. Add your environment variables
5. Deploy!

<!-- README_END -->