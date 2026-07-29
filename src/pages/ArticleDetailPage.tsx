import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeHighlight from 'rehype-highlight';
import { getArticleBySlug } from '../utils/articles';
import styles from './ArticleDetailPage.module.css';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? getArticleBySlug(slug) : undefined;

  if (!article) {
    return (
      <div className={styles.page}>
        <Link to="/articles" className={styles.backLink}>
          <ArrowLeft size={18} /> Back to all articles
        </Link>
        <div className={styles.notFound}>
          <h1>Article Not Found</h1>
          <p>The article you are looking for does not exist or has been removed.</p>
        </div>
      </div>
    );
  }

  return (
    <article className={styles.page}>
      <Link to="/articles" className={styles.backLink}>
        <ArrowLeft size={18} /> Back to all articles
      </Link>

      <header className={styles.header}>
        <div className={styles.meta}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Calendar size={15} /> {article.date}
          </span>
          <span>•</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Clock size={15} /> {article.readTime}
          </span>
        </div>

        <h1 className={styles.title}>{article.title}</h1>
        {article.description && (
          <p className={styles.description}>{article.description}</p>
        )}

        <div className={styles.tags}>
          {article.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>
      </header>

      <div className={styles.content}>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
        >
          {article.content}
        </ReactMarkdown>
      </div>
    </article>
  );
}
