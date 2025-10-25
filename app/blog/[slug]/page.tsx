'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { BlogPost } from '@/lib/types';

export default function BlogPostPage() {
  const params = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [params.slug]);

  const fetchPost = async () => {
    try {
      const response = await fetch(`/api/blog/${params.slug}`);
      const data = await response.json();
      setPost(data.post);
    } catch (error) {
      console.error('Error fetching blog post:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading post...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="error-container">
          <h1>Post Not Found</h1>
          <Link href="/blog" className="btn btn-primary">Back to Blog</Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="blog-post">
        <article className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/blog">Blog</Link>
            <span>/</span>
            <span>{post.title}</span>
          </nav>

          <header className="post-header">
            <span className="post-category">{post.category}</span>
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span>By {post.author}</span>
              <span>•</span>
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
            </div>
          </header>

          <div className="post-image">
            <img src={post.image} alt={post.title} width="1200" height="600" />
          </div>

          <div className="post-content">
            {post.content.split('\n').map((paragraph, index) => {
              if (paragraph.startsWith('# ')) {
                return <h1 key={index}>{paragraph.replace('# ', '')}</h1>;
              } else if (paragraph.startsWith('## ')) {
                return <h2 key={index}>{paragraph.replace('## ', '')}</h2>;
              } else if (paragraph.startsWith('### ')) {
                return <h3 key={index}>{paragraph.replace('### ', '')}</h3>;
              } else if (paragraph.startsWith('- ')) {
                return <li key={index}>{paragraph.replace('- ', '')}</li>;
              } else if (paragraph.trim()) {
                return <p key={index}>{paragraph}</p>;
              }
              return null;
            })}
          </div>

          <div className="post-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>

          <div className="post-footer">
            <Link href="/blog" className="btn btn-outline">
              ← Back to Blog
            </Link>
          </div>
        </article>
      </main>
      <Footer />

      <style jsx>{`
        .blog-post {
          min-height: 100vh;
          padding: var(--spacing-xl) 0;
        }

        .breadcrumb {
          display: flex;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-xl);
          font-size: 0.9rem;
        }

        .breadcrumb a {
          color: var(--color-primary);
        }

        .breadcrumb span {
          color: var(--color-text-light);
        }

        .post-header {
          text-align: center;
          margin-bottom: var(--spacing-xl);
        }

        .post-category {
          display: inline-block;
          background: var(--color-accent);
          color: var(--color-primary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: var(--spacing-md);
        }

        .post-header h1 {
          font-size: 3rem;
          margin-bottom: var(--spacing-md);
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }

        .post-meta {
          display: flex;
          justify-content: center;
          gap: var(--spacing-sm);
          color: var(--color-text-light);
          font-size: 1rem;
        }

        .post-image {
          width: 100%;
          height: 400px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin-bottom: var(--spacing-2xl);
        }

        .post-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .post-content {
          max-width: 800px;
          margin: 0 auto var(--spacing-2xl);
          line-height: 1.8;
        }

        .post-content h1 {
          font-size: 2rem;
          margin-top: var(--spacing-xl);
          margin-bottom: var(--spacing-md);
        }

        .post-content h2 {
          font-size: 1.75rem;
          margin-top: var(--spacing-lg);
          margin-bottom: var(--spacing-md);
        }

        .post-content h3 {
          font-size: 1.5rem;
          margin-top: var(--spacing-lg);
          margin-bottom: var(--spacing-sm);
        }

        .post-content p {
          margin-bottom: var(--spacing-md);
          color: var(--color-text-light);
        }

        .post-content li {
          margin-left: var(--spacing-xl);
          margin-bottom: var(--spacing-xs);
          color: var(--color-text-light);
        }

        .post-tags {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-sm);
          justify-content: center;
          margin-bottom: var(--spacing-xl);
        }

        .tag {
          background: var(--color-cream);
          color: var(--color-primary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 500;
        }

        .post-footer {
          text-align: center;
          padding-top: var(--spacing-xl);
          border-top: 1px solid var(--color-border);
        }

        .loading-container, .error-container {
          min-height: 60vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid var(--color-cream);
          border-top-color: var(--color-primary);
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-bottom: var(--spacing-md);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        @media (max-width: 768px) {
          .post-header h1 {
            font-size: 2rem;
          }

          .post-image {
            height: 250px;
          }
        }
      `}</style>
    </>
  );
}
