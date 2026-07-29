import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getAllArticles, getAllTags } from '../utils/articles';
import styles from './ArticlesPage.module.css';
import { Search, Calendar, Clock, ArrowLeft } from 'lucide-react';

export function ArticlesPage() {
  const allArticles = useMemo(() => getAllArticles(), []);
  const allTags = useMemo(() => getAllTags(), []);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const filteredArticles = useMemo(() => {
    return allArticles.filter((article) => {
      const matchesSearch =
        searchQuery.trim() === '' ||
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTag = selectedTag ? article.tags.includes(selectedTag) : true;

      return matchesSearch && matchesTag;
    });
  }, [allArticles, searchQuery, selectedTag]);

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>
        <ArrowLeft size={18} /> Back to Home
      </Link>

      <header className={styles.header}>
        <span className={styles.badge}>Articles & Ideas</span>
        <h1 className={styles.title}>All Articles</h1>
        <p className={styles.description}>
          Thoughts, technical tutorials, and architecture insights on modern software development.
        </p>
      </header>

      <div className={styles.controls}>
        <div className={styles.searchContainer}>
          <Search className={styles.searchIcon} size={18} />
          <input
            type="text"
            placeholder="Search articles by title, tag, or topic..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.tagsFilter}>
          <button
            className={`${styles.tagButton} ${
              selectedTag === null ? styles.activeTagButton : ''
            }`}
            onClick={() => setSelectedTag(null)}
          >
            All Tags
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              className={`${styles.tagButton} ${
                selectedTag === tag ? styles.activeTagButton : ''
              }`}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {filteredArticles.length > 0 ? (
        <div className={styles.grid}>
          {filteredArticles.map((article) => (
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
                <h2 className={styles.articleTitle}>{article.title}</h2>
                <p className={styles.articleDescription}>{article.description}</p>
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
      ) : (
        <div className={styles.noResults}>
          <h3>No articles found</h3>
          <p>Try clearing your search query or selecting a different tag.</p>
        </div>
      )}
    </div>
  );
}
