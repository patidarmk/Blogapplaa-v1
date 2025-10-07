import { Post } from "@/types/post";

export const posts: Post[] = [
  {
    id: 1,
    title: "The Future of AI in Web Development: Trends to Watch in 2024",
    slug: "future-ai-web-development-2024",
    excerpt: "Explore how artificial intelligence is revolutionizing web development, from automated code generation to intelligent user interfaces that adapt in real-time.",
    content: `# The Future of AI in Web Development

Artificial Intelligence is no longer a futuristic concept—it's transforming how we build and interact with web applications daily. In 2024, AI tools like GitHub Copilot and advanced LLMs are enabling developers to write code faster while maintaining higher quality standards.

## Key Trends

### 1. AI-Powered Code Generation
Tools that understand context and generate entire components based on natural language prompts are becoming standard. This reduces boilerplate and accelerates prototyping.

### 2. Intelligent UI/UX
AI analyzes user behavior to dynamically adjust layouts, personalize content, and even predict navigation paths, creating truly adaptive experiences.

### 3. Edge AI Integration
Running AI models directly in the browser via WebAssembly allows for privacy-focused, low-latency features without server dependency.

## Challenges and Opportunities
While AI enhances productivity, it also raises questions about code ownership and skill development. Developers must evolve to become AI orchestrators rather than just coders.

The integration of AI isn't just technical—it's reshaping the entire development lifecycle, from design to deployment.`,
    author: {
      name: "Alex Rivera",
      avatar: "https://picsum.photos/64/64?random=1",
      bio: "Senior Full-Stack Developer specializing in AI integration and modern web technologies with over 10 years of experience.",
    },
    category: "Technology",
    tags: ["AI", "Web Development", "Trends", "2024"],
    publishedAt: "2024-01-15T10:00:00Z",
    readTime: "8 min read",
    image: "https://picsum.photos/800/400?random=1",
    likes: 234,
    comments: 18,
  },
  {
    id: 2,
    title: "Building Scalable React Applications: Best Architecture Patterns",
    slug: "scalable-react-architecture-patterns",
    excerpt: "Discover proven strategies for architecting React apps that scale seamlessly with growing teams and user bases, focusing on maintainability and performance.",
    content: `# Building Scalable React Applications

Scaling React applications requires more than just adding features—it's about creating systems that remain flexible and performant as complexity increases.

## Core Principles

### Component Composition
Break down UIs into reusable, composable pieces. Use patterns like Compound Components to maintain flexibility without prop drilling.

### State Management
For medium to large apps, adopt tools like Zustand or Redux Toolkit. Normalize state to avoid duplication and ensure predictable updates.

### Performance Optimization
Implement code-splitting with React.lazy, memoization with useMemo/useCallback, and virtual scrolling for long lists to keep interactions smooth.

## Real-World Example
Consider an e-commerce dashboard: Separate concerns into modules for users, orders, and analytics, each with its own API layer and caching strategy.

Scalable architecture isn't a one-time setup—it's an ongoing practice that evolves with your application's needs.`,
    author: {
      name: "Jordan Lee",
      avatar: "https://picsum.photos/64/64?random=2",
      bio: "React Architect and Tech Lead at a leading SaaS company, passionate about clean code and performance.",
    },
    category: "Development",
    tags: ["React", "Architecture", "Scalability", "Best Practices"],
    publishedAt: "2024-01-12T14:30:00Z",
    readTime: "12 min read",
    image: "https://picsum.photos/800/400?random=2",
    likes: 189,
    comments: 24,
  },
  {
    id: 3,
    title: "Mastering Tailwind CSS: Advanced Techniques for Modern UIs",
    slug: "mastering-tailwind-css-advanced-techniques",
    excerpt: "Go beyond basics with Tailwind CSS—learn custom configurations, plugins, and optimization strategies to craft pixel-perfect, responsive designs.",
    content: `# Mastering Tailwind CSS

Tailwind CSS has democratized design systems, but true mastery comes from leveraging its full potential for complex, production-ready UIs.

## Advanced Configuration

### Custom Themes
Extend your tailwind.config.js with semantic color palettes and spacing scales tailored to your brand. Use CSS variables for dynamic theming.

### Plugins and Utilities
Create custom plugins for reusable patterns like glassmorphism effects or complex grid layouts. Combine with JIT mode for on-demand class generation.

## Optimization Tips
Purge unused styles in production, integrate with PostCSS for nesting, and use arbitrary values for one-off tweaks without bloating your CSS.

## Case Study: Dashboard Design
In a recent project, we used Tailwind's variant system to create responsive, dark-mode compatible components that reduced CSS bundle size by 40%.

Tailwind isn't just a utility library—it's a design methodology that empowers developers to build faster and iterate confidently.`,
    author: {
      name: "Taylor Kim",
      avatar: "https://picsum.photos/64/64?random=3",
      bio: "UI/UX Designer and Frontend Engineer focused on accessible, performant web experiences.",
    },
    category: "Design",
    tags: ["Tailwind", "CSS", "UI", "Design Systems"],
    publishedAt: "2024-01-10T09:15:00Z",
    readTime: "10 min read",
    image: "https://picsum.photos/800/400?random=3",
    likes: 156,
    comments: 12,
  },
  {
    id: 4,
    title: "Sustainable Web Development: Practices for a Greener Internet",
    slug: "sustainable-web-development-greener-internet",
    excerpt: "Learn how to optimize your web apps for energy efficiency, reducing carbon footprints while maintaining high performance and user satisfaction.",
    content: `# Sustainable Web Development

The internet consumes massive energy, but developers can lead the charge toward sustainability through smart coding practices.

## Measuring Impact
Use tools like Website Carbon Calculator to audit your site's emissions. Focus on metrics like bundle size, render blocking, and server requests.

## Optimization Strategies

### Efficient Code
Minimize JavaScript execution with tree-shaking and lazy loading. Prefer CSS animations over JS for smoother, less CPU-intensive effects.

### Image and Asset Management
Implement responsive images with modern formats (WebP, AVIF) and CDNs to reduce data transfer. Compress without losing quality.

### Dark Mode and Accessibility
Default to dark themes for OLED screens, which save power. Ensure inclusive design that doesn't compromise on sustainability.

By prioritizing green practices, we not only help the planet but also create faster, more reliable applications for users worldwide.`,
    author: {
      name: "Casey Patel",
      avatar: "https://picsum.photos/64/64?random=4",
      bio: "Sustainability Advocate and Full-Stack Developer committed to ethical tech solutions.",
    },
    category: "Technology",
    tags: ["Sustainability", "Performance", "Green Web", "Optimization"],
    publishedAt: "2024-01-08T16:45:00Z",
    readTime: "9 min read",
    image: "https://picsum.photos/800/400?random=4",
    likes: 201,
    comments: 30,
  },
  {
    id: 5,
    title: "TypeScript in Production: Advanced Patterns and Pitfalls",
    slug: "typescript-production-advanced-patterns",
    excerpt: "Elevate your TypeScript skills with discriminated unions, conditional types, and strategies to avoid common errors in large-scale applications.",
    content: `# TypeScript in Production

TypeScript transforms JavaScript development, but production use demands mastery of its advanced features to ensure type safety at scale.

## Advanced Type Patterns

### Discriminated Unions
Use literal types and discriminants for exhaustive pattern matching, making APIs more predictable and reducing runtime errors.

### Mapped and Conditional Types
Transform types dynamically—e.g., create readonly versions of objects or filter properties based on conditions for flexible utilities.

## Common Pitfalls
Beware of 'any' creep and overusing generics. Always prefer branded types for domain-specific safety and integrate with tools like Zod for runtime validation.

In a team of 20+ developers, these patterns cut our type-related bugs by 70%, proving TypeScript's ROI in complex codebases.`,
    author: {
      name: "Morgan Singh",
      avatar: "https://picsum.photos/64/64?random=5",
      bio: "TypeScript Expert and Software Engineer with a focus on type-safe architectures.",
    },
    category: "Development",
    tags: ["TypeScript", "Advanced", "Patterns", "Production"],
    publishedAt: "2024-01-05T11:20:00Z",
    readTime: "11 min read",
    image: "https://picsum.photos/800/400?random=5",
    likes: 178,
    comments: 22,
  },
  {
    id: 6,
    title: "Designing Accessible Web Experiences: A Comprehensive Guide",
    slug: "designing-accessible-web-experiences",
    excerpt: "Ensure your web apps are usable by everyone—dive into WCAG guidelines, ARIA roles, and practical implementation tips for inclusive design.",
    content: `# Designing Accessible Web Experiences

Accessibility isn't optional; it's essential for equitable digital experiences. Follow these principles to build inclusive web apps.

## WCAG Fundamentals
Adhere to AA level standards: Provide sufficient color contrast, keyboard navigation, and alt text for all media.

## Implementation Techniques

### Semantic HTML
Use native elements like <nav>, <main>, and <button> over divs. Screen readers rely on proper structure.

### ARIA and Testing
Enhance with ARIA attributes judiciously. Test with tools like WAVE and involve users with disabilities early.

## Success Metrics
Aim for 100% keyboard accessibility and regular audits. Accessible design also improves SEO and user engagement.

Creating accessible web experiences benefits all users, fostering a more inclusive internet for diverse audiences.`,
    author: {
      name: "Riley Chen",
      avatar: "https://picsum.photos/64/64?random=6",
      bio: "Accessibility Specialist and Frontend Developer advocating for universal design.",
    },
    category: "Design",
    tags: ["Accessibility", "WCAG", "Inclusive Design", "ARIA"],
    publishedAt: "2024-01-03T13:00:00Z",
    readTime: "7 min read",
    image: "https://picsum.photos/800/400?random=6",
    likes: 145,
    comments: 15,
  },
  {
    id: 7,
    title: "Serverless Architectures: Pros, Cons, and Real-World Applications",
    slug: "serverless-architectures-pros-cons",
    excerpt: "Unpack the benefits and challenges of serverless computing, with case studies from high-traffic apps using AWS Lambda and Vercel.",
    content: `# Serverless Architectures

Serverless computing abstracts infrastructure, allowing developers to focus on code. But is it right for every project?

## Advantages

### Cost Efficiency
Pay only for execution time, ideal for sporadic workloads like event-driven APIs.

### Scalability
Auto-scale to handle traffic spikes without manual provisioning—perfect for global apps.

## Drawbacks
Cold starts can introduce latency, and vendor lock-in is a risk. Debugging distributed systems requires new tools.

## Case Study: E-Commerce Backend
A recent migration to serverless reduced costs by 60% while handling Black Friday surges effortlessly.

Serverless shines in microservices but pair it with caching and warm-up strategies for optimal performance.`,
    author: {
      name: "Drew Morales",
      avatar: "https://picsum.photos/64/64?random=7",
      bio: "Cloud Architect experienced in serverless deployments across AWS, Azure, and Google Cloud.",
    },
    category: "Technology",
    tags: ["Serverless", "Architecture", "AWS", "Scalability"],
    publishedAt: "2023-12-28T15:30:00Z",
    readTime: "10 min read",
    image: "https://picsum.photos/800/400?random=7",
    likes: 167,
    comments: 19,
  },
  {
    id: 8,
    title: "Next.js 14: What's New and How to Migrate",
    slug: "nextjs-14-new-features-migration",
    excerpt: "Break down the latest updates in Next.js 14, including improved app router, partial prerendering, and step-by-step migration guides for existing projects.",
    content: `# Next.js 14: What's New

Next.js continues to evolve, with version 14 bringing performance boosts and developer experience enhancements.

## Key Features

### Partial Prerendering
Dynamically render parts of pages at request time while keeping static shells for faster initial loads.

### Turbopack Stability
The Rust-based bundler is now production-ready, offering faster builds and hot reloads.

## Migration Guide
Update your app router configuration, refactor server components, and test streaming for interactive elements.

We migrated a large-scale blog in under a week, seeing 30% faster page loads and smoother deployments.

Next.js 14 solidifies its position as the go-to framework for modern React applications.`,
    author: {
      name: "Sam Garcia",
      avatar: "https://picsum.photos/64/64?random=8",
      bio: "Next.js Consultant and Full-Stack Developer helping teams adopt modern frameworks.",
    },
    category: "Development",
    tags: ["Next.js", "React", "Migration", "Performance"],
    publishedAt: "2023-12-25T08:45:00Z",
    readTime: "9 min read",
    image: "https://picsum.photos/800/400?random=8",
    likes: 212,
    comments: 25,
  },
];