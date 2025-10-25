'use client';

import Link from 'next/link';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="hero" aria-label="Welcome to Sweet Delights">
          <div className="hero-content">
            <h1 className="fade-in">
              Handcrafted Cakes<br />
              Made with Love
            </h1>
            <p className="hero-subtitle fade-in">
              Creating beautiful, delicious memories for your special occasions
            </p>
            <div className="hero-buttons fade-in">
              <Link href="/products" className="btn btn-primary">
                Browse Cakes
              </Link>
              <Link href="/products?category=Custom+Cakes" className="btn btn-outline">
                Order Custom Cake
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200" 
              alt="Beautiful layered celebration cake with colorful decorations"
              loading="eager"
              width="1200"
              height="800"
            />
          </div>
        </section>

        {/* Features Section */}
        <section className="features" aria-label="Why choose us">
          <div className="container">
            <div className="features-grid">
              <div className="feature-card fade-in">
                <div className="feature-icon">🎨</div>
                <h3>Custom Designs</h3>
                <p>Bring your vision to life with our custom cake design service</p>
              </div>
              <div className="feature-card fade-in">
                <div className="feature-icon">🌾</div>
                <h3>Premium Ingredients</h3>
                <p>We use only the finest, locally-sourced ingredients</p>
              </div>
              <div className="feature-card fade-in">
                <div className="feature-icon">🚚</div>
                <h3>Free Delivery</h3>
                <p>Complimentary delivery on orders over $50 in our area</p>
              </div>
              <div className="feature-card fade-in">
                <div className="feature-icon">⭐</div>
                <h3>Satisfaction Guaranteed</h3>
                <p>We stand behind every cake we create</p>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories" aria-label="Product categories">
          <div className="container">
            <h2 className="section-title">Shop by Category</h2>
            <div className="categories-grid">
              <Link href="/products?category=Birthday+Cakes" className="category-card">
                <img 
                  src="https://images.unsplash.com/photo-1558636508-e0db3814bd1d?w=600" 
                  alt="Birthday cakes collection"
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <div className="category-overlay">
                  <h3>Birthday Cakes</h3>
                  <p>Celebrate in style</p>
                </div>
              </Link>
              <Link href="/products?category=Wedding+Cakes" className="category-card">
                <img 
                  src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=600" 
                  alt="Wedding cakes collection"
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <div className="category-overlay">
                  <h3>Wedding Cakes</h3>
                  <p>Elegant & unforgettable</p>
                </div>
              </Link>
              <Link href="/products?category=Cupcakes" className="category-card">
                <img 
                  src="https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?w=600" 
                  alt="Cupcakes collection"
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <div className="category-overlay">
                  <h3>Cupcakes</h3>
                  <p>Perfect for any occasion</p>
                </div>
              </Link>
              <Link href="/products?category=Custom+Cakes" className="category-card">
                <img 
                  src="https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=600" 
                  alt="Custom cakes collection"
                  loading="lazy"
                  width="600"
                  height="400"
                />
                <div className="category-overlay">
                  <h3>Custom Cakes</h3>
                  <p>Your dream, our creation</p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="testimonials" aria-label="Customer testimonials">
          <div className="container">
            <h2 className="section-title">What Our Customers Say</h2>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="stars" aria-label="5 out of 5 stars">
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                </div>
                <p className="testimonial-text">
                  "The wedding cake was absolutely stunning! Not only did it look amazing, 
                  but it tasted incredible too. All our guests were raving about it!"
                </p>
                <p className="testimonial-author">— Sarah & Michael</p>
              </div>
              <div className="testimonial-card">
                <div className="stars" aria-label="5 out of 5 stars">
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                </div>
                <p className="testimonial-text">
                  "Best birthday cake ever! The custom design was exactly what we wanted, 
                  and the vanilla cake was so moist and delicious."
                </p>
                <p className="testimonial-author">— Jennifer K.</p>
              </div>
              <div className="testimonial-card">
                <div className="stars" aria-label="5 out of 5 stars">
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                  <span className="star">★</span>
                </div>
                <p className="testimonial-text">
                  "The cupcakes were a hit at our corporate event! Beautiful presentation 
                  and the variety of flavors was perfect."
                </p>
                <p className="testimonial-author">— Tech Corp Inc.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="cta" aria-label="Ready to order">
          <div className="container">
            <div className="cta-content">
              <h2>Ready to Order Your Perfect Cake?</h2>
              <p>Browse our collection or contact us for a custom design consultation</p>
              <div className="cta-buttons">
                <Link href="/products" className="btn btn-primary">
                  Shop Now
                </Link>
                <Link href="/contact" className="btn btn-secondary">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />

      <style jsx>{`
        .hero {
          position: relative;
          min-height: 600px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: var(--spacing-xl);
          padding: var(--spacing-2xl) var(--spacing-md);
          background: linear-gradient(135deg, var(--color-cream) 0%, var(--color-white) 100%);
          overflow: hidden;
        }

        .hero-content {
          max-width: 600px;
          padding-left: var(--spacing-xl);
          z-index: 2;
        }

        .hero h1 {
          font-size: 3.5rem;
          line-height: 1.2;
          margin-bottom: var(--spacing-md);
          color: var(--color-text-dark);
        }

        .hero-subtitle {
          font-size: 1.25rem;
          color: var(--color-text-light);
          margin-bottom: var(--spacing-xl);
        }

        .hero-buttons {
          display: flex;
          gap: var(--spacing-md);
          flex-wrap: wrap;
        }

        .hero-image {
          position: relative;
          height: 100%;
          min-height: 500px;
        }

        .hero-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
        }

        .features {
          padding: var(--spacing-2xl) 0;
          background: var(--color-white);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-xl);
        }

        .feature-card {
          text-align: center;
          padding: var(--spacing-xl);
          background: var(--color-cream);
          border-radius: var(--radius-lg);
          transition: transform 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: var(--spacing-md);
        }

        .feature-card h3 {
          margin-bottom: var(--spacing-sm);
          color: var(--color-text-dark);
        }

        .feature-card p {
          color: var(--color-text-light);
        }

        .categories {
          padding: var(--spacing-2xl) 0;
          background: var(--color-cream);
        }

        .section-title {
          text-align: center;
          margin-bottom: var(--spacing-xl);
          font-size: 2.5rem;
        }

        .categories-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: var(--spacing-lg);
        }

        .category-card {
          position: relative;
          height: 300px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .category-card:hover {
          transform: scale(1.02);
        }

        .category-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .category-card:hover img {
          transform: scale(1.1);
        }

        .category-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: var(--spacing-lg);
          background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
          color: white;
        }

        .category-overlay h3 {
          color: white;
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }

        .category-overlay p {
          color: rgba(255,255,255,0.9);
        }

        .testimonials {
          padding: var(--spacing-2xl) 0;
          background: var(--color-white);
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: var(--spacing-xl);
        }

        .testimonial-card {
          background: var(--color-cream);
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .testimonial-text {
          font-style: italic;
          margin: var(--spacing-md) 0;
          color: var(--color-text-dark);
          line-height: 1.6;
        }

        .testimonial-author {
          font-weight: 600;
          color: var(--color-primary);
        }

        .cta {
          padding: var(--spacing-2xl) 0;
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
          color: white;
        }

        .cta-content {
          text-align: center;
          max-width: 700px;
          margin: 0 auto;
        }

        .cta h2 {
          color: white;
          font-size: 2.5rem;
          margin-bottom: var(--spacing-md);
        }

        .cta p {
          font-size: 1.25rem;
          margin-bottom: var(--spacing-xl);
          color: rgba(255,255,255,0.95);
        }

        .cta-buttons {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          flex-wrap: wrap;
        }

        @media (max-width: 968px) {
          .hero {
            grid-template-columns: 1fr;
            min-height: auto;
            padding: var(--spacing-lg);
          }

          .hero-content {
            padding-left: 0;
            text-align: center;
          }

          .hero h1 {
            font-size: 2.5rem;
          }

          .hero-buttons {
            justify-content: center;
          }

          .hero-image {
            min-height: 300px;
          }

          .features-grid {
            grid-template-columns: 1fr;
          }

          .categories-grid {
            grid-template-columns: 1fr;
          }

          .testimonials-grid {
            grid-template-columns: 1fr;
          }

          .cta h2 {
            font-size: 2rem;
          }

          .cta-buttons {
            flex-direction: column;
            align-items: stretch;
          }
        }
      `}</style>
    </>
  );
}
