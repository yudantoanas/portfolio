import type { Article } from '../types/article';

const articleFiles = import.meta.glob<{ default: string }>('/src/content/articles/*.md', {
  query: '?raw',
  eager: true,
});

function parseFrontmatter(rawContent: string): { data: Record<string, any>; content: string } {
  const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
  const match = rawContent.match(frontmatterRegex);

  if (!match) {
    return { data: {}, content: rawContent };
  }

  const yamlBlock = match[1];
  const content = match[2];
  const data: Record<string, any> = {};

  yamlBlock.split('\n').forEach((line) => {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) return;
    const key = line.slice(0, colonIdx).trim();
    let valStr = line.slice(colonIdx + 1).trim();

    if (valStr.startsWith('"') && valStr.endsWith('"')) {
      valStr = valStr.slice(1, -1);
    } else if (valStr.startsWith('[') && valStr.endsWith(']')) {
      try {
        data[key] = JSON.parse(valStr);
        return;
      } catch {
        data[key] = valStr
          .slice(1, -1)
          .split(',')
          .map((s) => s.trim().replace(/^["']|["']$/g, ''))
          .filter(Boolean);
        return;
      }
    } else if (valStr === 'true') {
      data[key] = true;
      return;
    } else if (valStr === 'false') {
      data[key] = false;
      return;
    }
    data[key] = valStr;
  });

  return { data, content };
}

export function getAllArticles(): Article[] {
  const articles: Article[] = [];

  for (const path in articleFiles) {
    const rawContent = articleFiles[path].default || '';
    const slug = path.split('/').pop()?.replace(/\.md$/, '') || '';

    const { data, content } = parseFrontmatter(rawContent);

    const words = content.trim().split(/\s+/).filter(Boolean).length;
    const readTimeMinutes = Math.max(1, Math.ceil(words / 200));

    articles.push({
      slug,
      title: data.title || slug,
      date: data.date || '',
      description: data.description || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      coverImage: data.coverImage,
      featured: Boolean(data.featured),
      readTime: `${readTimeMinutes} min read`,
      content,
    });
  }

  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getArticleBySlug(slug: string): Article | undefined {
  const articles = getAllArticles();
  return articles.find((a) => a.slug === slug);
}

export function getAllTags(): string[] {
  const articles = getAllArticles();
  const tagsSet = new Set<string>();
  articles.forEach((a) => a.tags.forEach((t) => tagsSet.add(t)));
  return Array.from(tagsSet);
}
