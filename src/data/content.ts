import {
  Code2,
  Lightbulb,
  Sparkles,
  Gamepad2,
  Coffee,
  Flame,
  type LucideIcon
} from 'lucide-react'

// --- Types ---

export type Category = {
  id: string
  slug: string
  name: string
  description?: string
  icon: LucideIcon
  color: string
}

export type Author = {
  name: string
  avatar: string
  role?: string
}

export type Tip = {
  id: string
  title: string
  excerpt: string
  content: string
  slug: string
  categorySlug: string
  tags: string[]
  author: Author
  likes: number
  publishedAt: string
  coverImage?: string
}

// --- Categories Data ---

export const CATEGORIES: Category[] = [
  {
    id: '1',
    slug: 'dev',
    name: 'Development',
    description: 'Coding tips, snippets, and best practices.',
    icon: Code2,
    color: 'text-blue-500'
  },
  {
    id: '2',
    slug: 'life',
    name: 'Life Hacks',
    description: 'Tricks to make everyday life easier.',
    icon: Lightbulb,
    color: 'text-yellow-500'
  },
  {
    id: '3',
    slug: 'design',
    name: 'Design',
    description: 'UI/UX inspiration and design patterns.',
    icon: Sparkles,
    color: 'text-purple-500'
  },
  {
    id: '4',
    slug: 'gaming',
    name: 'Gaming',
    description: 'Strategies and hidden gems.',
    icon: Gamepad2,
    color: 'text-green-500'
  },
  {
    id: '5',
    slug: 'lifestyle',
    name: 'Lifestyle',
    description: 'Health, productivity, and well-being.',
    icon: Coffee,
    color: 'text-amber-700'
  },
]

// --- Content Data ---

export const TIPS: Tip[] = [
  {
    id: '1',
    title: 'Mastering React Server Components',
    excerpt: 'Understanding the paradigm shift in modern web development and how to leverage RSC for better performance.',
    content: `
React Server Components (RSC) represent a major shift in how we build React applications. Unlike traditional React components that run on the client, RSCs run exclusively on the server.

### Why does this matter?
- **Zero Bundle Size**: Server components aren't sent to the browser.
- **Direct Backend Access**: Query your database directly from your component.
- **Automatic Code Splitting**: Client components are automatically split.

It's not just a performance optimization; it's a new mental model for building hybrid apps.
    `.trim(),
    slug: 'mastering-rsc',
    categorySlug: 'dev',
    tags: ['React', 'Web', 'Performance'],
    author: {
      name: 'Alex Dev',
      avatar: 'AD',
      role: 'Senior Engineer'
    },
    likes: 342,
    publishedAt: '2023-10-25T12:00:00Z',
    coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=1000'
  },
  {
    id: '2',
    title: 'The Perfect V60 Coffee',
    excerpt: 'A guide to brewing the best cup of coffee using a V60 pour-over method.',
    content: `
The V60 is a classic pour-over method that brings out the cleanest notes in your coffee.

### The Recipe
1. **Ratio**: 1:16 (20g coffee to 320ml water)
2. **Grind**: Medium-fine (like table salt)
3. **Temp**: 94°C
4. **Bloom**: Pour 60g water, wait 45s.
5. **Pour**: Slowly pour the rest in concentric circles.

Enjoy your perfect cup!
    `.trim(),
    slug: 'v60-coffee',
    categorySlug: 'lifestyle',
    tags: ['Coffee', 'Morning', 'Guide'],
    author: {
      name: 'Sarah Brew',
      avatar: 'SB',
      role: 'Barista'
    },
    likes: 856,
    publishedAt: '2023-11-15T08:30:00Z',
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000'
  },
  {
    id: '3',
    title: 'Minimalist Desk Setup',
    excerpt: 'How to declutter your workspace to improve focus and productivity properly.',
    content: 'A clean desk is a clear mind...',
    slug: 'minimalist-desk',
    categorySlug: 'design',
    tags: ['Workspace', 'Productivity'],
    author: { name: 'Mike Design', avatar: 'MD' },
    likes: 1205,
    publishedAt: '2023-12-01T09:00:00Z',
    coverImage: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=1000'
  },
  {
    id: '4',
    title: 'Hidden VS Code Shortcuts',
    excerpt: 'Boost your coding speed with these 10 lesser-known VS Code keyboard shortcuts.',
    content: 'Cmd+D to access multiple cursors is life changing...',
    slug: 'vscode-shortcuts',
    categorySlug: 'dev',
    tags: ['VSCode', 'Productivity'],
    author: { name: 'Coder Joe', avatar: 'CJ' },
    likes: 230,
    publishedAt: '2023-12-10T14:15:00Z',
  }
]
