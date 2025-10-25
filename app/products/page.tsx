'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Product } from '@/lib/types';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Get category and search from URL
    const params = new URLSearchParams(window.location.search);
    const category = params.get('category') || 'All';
    const search = params.get('search') || '';
    
    setSelectedCategory(category);
    setSearchQuery(search);

    fetchProducts(category, search);
  }, []);

  const fetchProducts = async (category?: string, search?: string) => {
    setLoading(true);
    try {
      let url = '/api/products?';
      if (category && category !== 'All') {
        url += `category=${encodeURIComponent(category)}&`;
      }
      if (search) {
        url += `search=${encodeURIComponent(search)}`;
      }

      const response = await fetch(url);
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Birthday Cakes', 'Wedding Cakes', 'Cupcakes', 'Custom Cakes'];

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    fetchProducts(category, searchQuery);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    fetchProducts(selectedCategory, query);
  };

  return (
    <>
      <Navbar />
      <main className="products-page">
        <div className="page-header">
          <div className="container">
            <h1>Our Delicious Cakes</h1>
            <p>Handcrafted with love and the finest ingredients</p>
          </div>
        </div>

        <div className="container">
          <div className="products-layout">
            <aside className="sidebar" role="complementary" aria-label="Product filters">
              <div className="filter-section">
                <h3>Categories</h3>
                <ul className="category-list" role="list">
                  {categories.map((category) => (
                    <li key={category}>
                      <button
                        className={`category-button ${selectedCategory === category ? 'active' : ''}`}
                        onClick={() => handleCategoryChange(category)}
                        aria-pressed={selectedCategory === category}
                      >
                        {category}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="filter-section">
                <h3>Search</h3>
                <input
                  type="search"
                  placeholder="Search cakes..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="search-input"
                  aria-label="Search products"
                />
              </div>

              <div className="filter-section promo-box">
                <h4>🎉 Special Offer</h4>
                <p>Use code <strong>WELCOME10</strong> for 10% off your first order!</p>
              </div>
            </aside>

            <div className="products-content">
              <div className="products-header">
                <p className="results-count" role="status" aria-live="polite">
                  {loading ? 'Loading...' : `${products.length} cakes found`}
                </p>
              </div>

              {loading ? (
                <div className="loading" role="status" aria-label="Loading products">
                  <div className="spinner"></div>
                  <p>Loading delicious cakes...</p>
                </div>
              ) : products.length === 0 ? (
                <div className="no-results" role="status">
                  <p>No cakes found matching your criteria.</p>
                  <button 
                    onClick={() => {
                      setSelectedCategory('All');
                      setSearchQuery('');
                      fetchProducts('All', '');
                    }}
                    className="btn btn-primary"
                  >
                    Show All Cakes
                  </button>
                </div>
              ) : (
                <div className="products-grid">
                  {products.map((product) => (
                    <article key={product.id} className="product-card">
                      <Link href={`/products/${product.slug}`} className="product-link">
                        <div className="product-image">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            loading="lazy"
                            width="400"
                            height="300"
                          />
                          {!product.inStock && (
                            <span className="out-of-stock-badge" aria-label="Out of stock">
                              Out of Stock
                            </span>
                          )}
                        </div>
                        <div className="product-info">
                          <span className="product-category">{product.category}</span>
                          <h3 className="product-name">{product.name}</h3>
                          <p className="product-description">{product.description}</p>
                          <div className="product-rating" aria-label={`Rated ${product.rating} out of 5 stars with ${product.reviewCount} reviews`}>
                            <div className="stars">
                              {[...Array(5)].map((_, i) => (
                                <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>
                                  ★
                                </span>
                              ))}
                            </div>
                            <span className="review-count">({product.reviewCount})</span>
                          </div>
                          <div className="product-footer">
                            <span className="product-price" aria-label={`Price: $${product.price.toFixed(2)}`}>
                              ${product.price.toFixed(2)}
                            </span>
                            <span className="view-details">View Details →</span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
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

        .products-page {
          min-height: 100vh;
        }

        .products-layout {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: var(--spacing-xl);
          padding: var(--spacing-xl) 0;
        }

        .sidebar {
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .filter-section {
          background: white;
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          margin-bottom: var(--spacing-md);
          box-shadow: var(--shadow-sm);
        }

        .filter-section h3 {
          font-size: 1.25rem;
          margin-bottom: var(--spacing-md);
          color: var(--color-text-dark);
        }

        .category-list {
          list-style: none;
          padding: 0;
        }

        .category-button {
          width: 100%;
          text-align: left;
          padding: var(--spacing-sm);
          background: transparent;
          color: var(--color-text-light);
          border: none;
          border-radius: var(--radius-sm);
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .category-button:hover {
          background: var(--color-cream);
          color: var(--color-primary);
        }

        .category-button.active {
          background: var(--color-primary);
          color: white;
        }

        .promo-box {
          background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-cream) 100%);
          border: 2px dashed var(--color-primary);
        }

        .promo-box h4 {
          font-size: 1.125rem;
          margin-bottom: var(--spacing-sm);
        }

        .promo-box p {
          font-size: 0.9rem;
          color: var(--color-text-dark);
        }

        .promo-box strong {
          color: var(--color-primary);
          font-weight: 600;
        }

        .products-content {
          flex: 1;
        }

        .products-header {
          margin-bottom: var(--spacing-lg);
        }

        .results-count {
          font-weight: 500;
          color: var(--color-text-light);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: var(--spacing-xl);
        }

        .product-card {
          background: white;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .product-link {
          display: block;
          color: inherit;
          text-decoration: none;
        }

        .product-image {
          position: relative;
          width: 100%;
          height: 250px;
          overflow: hidden;
        }

        .product-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .product-card:hover .product-image img {
          transform: scale(1.05);
        }

        .out-of-stock-badge {
          position: absolute;
          top: var(--spacing-sm);
          right: var(--spacing-sm);
          background: var(--color-error);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .product-info {
          padding: var(--spacing-lg);
        }

        .product-category {
          display: inline-block;
          font-size: 0.875rem;
          color: var(--color-primary);
          font-weight: 600;
          margin-bottom: var(--spacing-xs);
        }

        .product-name {
          font-size: 1.25rem;
          margin-bottom: var(--spacing-sm);
          color: var(--color-text-dark);
        }

        .product-description {
          font-size: 0.9rem;
          color: var(--color-text-light);
          margin-bottom: var(--spacing-md);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .product-rating {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          margin-bottom: var(--spacing-md);
        }

        .star.filled {
          color: #FFD700;
        }

        .star:not(.filled) {
          color: #E0E0E0;
        }

        .review-count {
          font-size: 0.875rem;
          color: var(--color-text-light);
        }

        .product-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: var(--spacing-md);
          border-top: 1px solid var(--color-border);
        }

        .product-price {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary);
        }

        .view-details {
          color: var(--color-secondary);
          font-weight: 600;
          font-size: 0.9rem;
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

        .no-results {
          text-align: center;
          padding: var(--spacing-2xl);
        }

        .no-results p {
          font-size: 1.25rem;
          margin-bottom: var(--spacing-lg);
        }

        @media (max-width: 968px) {
          .products-layout {
            grid-template-columns: 1fr;
          }

          .sidebar {
            position: static;
          }

          .products-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
