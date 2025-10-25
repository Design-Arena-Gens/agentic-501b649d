'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check cart count
    const cart = localStorage.getItem('cart');
    if (cart) {
      const items = JSON.parse(cart);
      setCartCount(items.length);
    }

    // Check login status
    const token = localStorage.getItem('auth-token');
    setIsLoggedIn(!!token);
  }, []);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="container">
        <div className="nav-wrapper">
          <Link href="/" className="logo" aria-label="Sweet Delights Home">
            <span className="logo-icon">🎂</span>
            <span className="logo-text">Sweet Delights</span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <span className="hamburger"></span>
            <span className="hamburger"></span>
            <span className="hamburger"></span>
          </button>

          <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <div className="nav-links">
              <Link href="/products?category=Birthday+Cakes" className="nav-link">
                Birthday Cakes
              </Link>
              <Link href="/products?category=Wedding+Cakes" className="nav-link">
                Wedding Cakes
              </Link>
              <Link href="/products?category=Cupcakes" className="nav-link">
                Cupcakes
              </Link>
              <Link href="/products?category=Custom+Cakes" className="nav-link">
                Custom Cakes
              </Link>
              <Link href="/blog" className="nav-link">
                Blog
              </Link>
              <Link href="/contact" className="nav-link">
                Contact
              </Link>
            </div>

            <div className="nav-actions">
              <div className="search-container">
                <input
                  type="search"
                  placeholder="Search cakes..."
                  className="search-input"
                  aria-label="Search products"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      window.location.href = `/products?search=${encodeURIComponent((e.target as HTMLInputElement).value)}`;
                    }
                  }}
                />
              </div>

              {isLoggedIn ? (
                <Link href="/account" className="nav-icon" aria-label="My Account">
                  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                  </svg>
                </Link>
              ) : (
                <Link href="/login" className="nav-link-btn">
                  Login
                </Link>
              )}

              <Link href="/cart" className="nav-icon cart-icon" aria-label={`Shopping cart with ${cartCount} items`}>
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                {cartCount > 0 && (
                  <span className="cart-badge" aria-label={`${cartCount} items in cart`}>
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          background: var(--color-white);
          box-shadow: var(--shadow-sm);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .nav-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: var(--spacing-md) 0;
          gap: var(--spacing-lg);
        }

        .logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-family: var(--font-serif);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary);
          text-decoration: none;
        }

        .logo-icon {
          font-size: 2rem;
        }

        .menu-toggle {
          display: none;
          flex-direction: column;
          gap: 0.25rem;
          background: none;
          padding: 0.5rem;
        }

        .hamburger {
          width: 24px;
          height: 2px;
          background: var(--color-text-dark);
          transition: all 0.3s ease;
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: var(--spacing-xl);
          flex: 1;
          justify-content: space-between;
        }

        .nav-links {
          display: flex;
          gap: var(--spacing-lg);
        }

        .nav-link {
          color: var(--color-text-dark);
          font-weight: 500;
          transition: color 0.3s ease;
        }

        .nav-link:hover {
          color: var(--color-primary);
        }

        .nav-link-btn {
          padding: 0.5rem 1rem;
          background: var(--color-primary);
          color: white;
          border-radius: var(--radius-md);
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .nav-link-btn:hover {
          background: var(--color-primary-dark);
          transform: translateY(-2px);
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }

        .search-container {
          position: relative;
        }

        .search-input {
          padding: 0.5rem 1rem;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-full);
          width: 200px;
          font-size: 0.875rem;
        }

        .nav-icon {
          position: relative;
          color: var(--color-text-dark);
          transition: color 0.3s ease;
        }

        .nav-icon:hover {
          color: var(--color-primary);
        }

        .cart-icon {
          position: relative;
        }

        .cart-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          background: var(--color-primary);
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        @media (max-width: 968px) {
          .menu-toggle {
            display: flex;
          }

          .nav-menu {
            position: fixed;
            top: 80px;
            left: 0;
            right: 0;
            background: white;
            flex-direction: column;
            gap: var(--spacing-md);
            padding: var(--spacing-lg);
            box-shadow: var(--shadow-lg);
            transform: translateY(-120%);
            opacity: 0;
            transition: all 0.3s ease;
            pointer-events: none;
          }

          .nav-menu.active {
            transform: translateY(0);
            opacity: 1;
            pointer-events: all;
          }

          .nav-links {
            flex-direction: column;
            width: 100%;
            gap: var(--spacing-sm);
          }

          .nav-actions {
            width: 100%;
            justify-content: space-between;
          }

          .search-input {
            width: 100%;
          }
        }
      `}</style>
    </nav>
  );
}
