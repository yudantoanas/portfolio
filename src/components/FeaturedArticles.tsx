import { Link } from 'react-router-dom';
import { getAllArticles } from '../utils/articles';
import styles from './FeaturedArticles.module.css';
import { ArrowRight, Calendar, Clock } from 'lucide-react';

export function FeaturedArticles() {
  const articles = getAllArticles().slice(0, 3);

  if (articles.length === 0) return null;

  return (
    <section className={styles.section} id="articles">
      <div className={styles.header}>
        <div className={styles.titleGroup}>
          <span className={styles.subtitle}>Writing & Insights</span>
          <h2 className={styles.title}>Featured Articles</h2>
        </div>
        <Link to="/articles" className={styles.viewAllLink}>
          View all articles <ArrowRight size={18} />
        </Link>
      </div>

      <div className={styles.grid}>
        {articles.map((article) => (
          <Link
            key={article.slug}
            to={`/articles/${article.slug}`}
            className={styles.card}
          >
            <div>
              <div className={styles.meta}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Calendar size={14} /> {article.date}
                </span>
                <span>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={14} /> {article.readTime}
                </span>
              </div>
              <h3 className={styles.articleTitle}>{article.title}</h3>
              <p className={styles.description}>{article.description}</p>
            </div>

            <div className={styles.tags}>
              {article.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  #{tag}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
