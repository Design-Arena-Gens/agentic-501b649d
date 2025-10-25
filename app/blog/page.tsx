'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BlogPost } from '@/lib/types';

export default function BlogPage() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/blog');
      const data = await response.json();
      setPosts(data.posts);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="blog-page">
        <div className="page-header">
          <div className="container">
            <h1>Our Blog</h1>
            <p>Recipes, tips, and sweet inspiration</p>
          </div>
        </div>

        <div className="container">
          {loading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading posts...</p>
            </div>
          ) : (
            <div className="blog-grid">
              {posts.map((post) => (
                <article key={post.id} className="blog-card">
                  <Link href={`/blog/${post.slug}`} className="blog-link">
                    <div className="blog-image">
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        width="600"
                        height="400"
                      />
                      <span className="blog-category">{post.category}</span>
                    </div>
                    <div className="blog-content">
                      <time className="blog-date" dateTime={post.publishedAt}>
                        {new Date(post.publishedAt).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </time>
                      <h2>{post.title}</h2>
                      <p className="blog-excerpt">{post.excerpt}</p>
                      <div className="blog-meta">
                        <span className="blog-author">By {post.author}</span>
                        <span className="read-more">Read more →</span>
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .blog-page {
          min-height: 100vh;
        }

        .page-header {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
          color: white;
          padding: var(--spacing-2xl) 0;
          text-align: center;
        }

        .page-header h1 {
          color: white;
          margin-bottom: var(--spacing-sm);
        }

        .page-header p {
          font-size: 1.25rem;
          color: rgba(255,255,255,0.95);
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: var(--spacing-xl);
          padding: var(--spacing-xl) 0;
        }

        .blog-card {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.3s ease;
        }

        .blog-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .blog-link {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        .blog-image {
          position: relative;
          width: 100%;
          height: 250px;
          overflow: hidden;
        }

        .blog-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .blog-card:hover .blog-image img {
          transform: scale(1.05);
        }

        .blog-category {
          position: absolute;
          top: var(--spacing-md);
          left: var(--spacing-md);
          background: var(--color-primary);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .blog-content {
          padding: var(--spacing-lg);
        }

        .blog-date {
          display: block;
          font-size: 0.875rem;
          color: var(--color-text-light);
          margin-bottom: var(--spacing-sm);
        }

        .blog-content h2 {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-md);
          color: var(--color-text-dark);
        }

        .blog-excerpt {
          color: var(--color-text-light);
          margin-bottom: var(--spacing-md);
          line-height: 1.6;
        }

        .blog-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-border);
        }

        .blog-author {
          font-size: 0.875rem;
          color: var(--color-text-light);
        }

        .read-more {
          color: var(--color-primary);
          font-weight: 600;
        }

        .loading {
          text-align: center;
          padding: var(--spacing-2xl);
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid var(--color-cream);
          border-top-color: var(--color-primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin: 0 auto var(--spacing-md);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .blog-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
