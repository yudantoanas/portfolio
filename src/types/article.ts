export interface ArticleMeta {
  title: string;
  date: string;
  description: string;
  tags: string[];
  coverImage?: string;
  featured?: boolean;
}

export interface Article extends ArticleMeta {
  slug: string;
  readTime: string;
  content: string;
}
