---
title: "Welcome to My Engineering Blog"
date: "2026-07-28"
description: "Why I decided to start writing articles and what topics I will cover on web development, system architecture, and AI."
tags: ["Portfolio", "Web Dev", "Career"]
featured: true
---

# Welcome to My Engineering Blog!

Hello world! I've officially added an **articles section** to my personal portfolio. 

As a software engineer, building projects is only half the journey. Sharing technical takeaways, architectural patterns, and lessons learned during development is crucial for personal growth and giving back to the community.

## What I'll Write About

Here are some of the main topics you can expect on this blog:

1. **Modern Frontend & Design**: Deep dives into React, Vite, CSS design systems, and micro-interactions.
2. **Backend & Systems**: Full-stack API architecture, database performance, and cloud deployment.
3. **AI & Tooling**: Agentic coding workflows, AI-assisted development, and developer productivity hacks.

## Quick Code Example

Here is how code snippets look with syntax highlighting:

```typescript
interface Article {
  slug: string;
  title: string;
  date: string;
  tags: string[];
}

function getArticleSummary(article: Article): string {
  return `[${article.date}] ${article.title} - Tags: ${article.tags.join(', ')}`;
}

console.log(getArticleSummary({
  slug: 'welcome',
  title: 'Welcome to My Blog',
  date: '2026-07-28',
  tags: ['Tech', 'React']
}));
```

Stay tuned for more detailed posts coming soon!
