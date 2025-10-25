'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { Product, ProductSize, CustomizationOption } from '@/lib/types';

export default function ProductDetailPage() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedCustomizations, setSelectedCustomizations] = useState<{ [key: string]: CustomizationOption }>({});
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    fetchProduct();
  }, [params.slug]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(`/api/products/${params.slug}`);
      const data = await response.json();
      
      if (data.product) {
        setProduct(data.product);
        if (data.product.sizes.length > 0) {
          setSelectedSize(data.product.sizes[0]);
        }
        
        // Set default customizations
        const defaultCustomizations: { [key: string]: CustomizationOption } = {};
        data.product.customizations.forEach((custom: any) => {
          if (custom.options.length > 0) {
            defaultCustomizations[custom.id] = custom.options[0];
          }
        });
        setSelectedCustomizations(defaultCustomizations);
      }
    } catch (error) {
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const calculateTotalPrice = (): number => {
    if (!product) return 0;
    
    let total = product.price;
    if (selectedSize) {
      total += selectedSize.priceModifier;
    }
    Object.values(selectedCustomizations).forEach(customization => {
      total += customization.priceModifier;
    });
    return total * quantity;
  };

  const addToCart = () => {
    if (!product || !selectedSize) return;

    const cartItem = {
      id: `${product.id}_${Date.now()}`,
      productId: product.id,
      product,
      quantity,
      selectedSize,
      selectedCustomizations,
      totalPrice: calculateTotalPrice()
    };

    // Get existing cart
    const existingCart = localStorage.getItem('cart');
    const cart = existingCart ? JSON.parse(existingCart) : [];
    
    // Add new item
    cart.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(cart));

    // Show toast notification
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);

    // Update cart count in navbar
    window.dispatchEvent(new Event('cartUpdated'));
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading product details...</p>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="error-container">
          <h1>Product Not Found</h1>
          <p>Sorry, we couldn't find the cake you're looking for.</p>
          <a href="/products" className="btn btn-primary">Browse All Cakes</a>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="product-detail">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/products">Products</a>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <div className="product-layout">
            <div className="product-gallery">
              <div className="main-image">
                <img
                  src={product.images[selectedImage]}
                  alt={`${product.name} - View ${selectedImage + 1}`}
                  width="600"
                  height="600"
                />
              </div>
              {product.images.length > 1 && (
                <div className="thumbnail-list" role="list">
                  {product.images.map((image, index) => (
                    <button
                      key={index}
                      className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                      aria-label={`View image ${index + 1}`}
                      role="listitem"
                    >
                      <img src={image} alt={`Thumbnail ${index + 1}`} />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="product-details">
              <span className="category-badge">{product.category}</span>
              <h1>{product.name}</h1>
              
              <div className="rating-section" aria-label={`Rated ${product.rating} out of 5 stars`}>
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="rating-text">{product.rating} ({product.reviewCount} reviews)</span>
              </div>

              <p className="description">{product.description}</p>

              <div className="price-display">
                <span className="price" aria-label={`Price: $${calculateTotalPrice().toFixed(2)}`}>
                  ${calculateTotalPrice().toFixed(2)}
                </span>
                {quantity > 1 && (
                  <span className="price-per-unit">
                    (${(calculateTotalPrice() / quantity).toFixed(2)} each)
                  </span>
                )}
              </div>

              {/* Size Selection */}
              {product.sizes.length > 0 && (
                <div className="option-section">
                  <label className="option-label">
                    <span className="label-text">Size:</span>
                    <span className="selected-value">{selectedSize?.name} - {selectedSize?.servings}</span>
                  </label>
                  <div className="size-options" role="radiogroup" aria-label="Size options">
                    {product.sizes.map((size) => (
                      <button
                        key={size.id}
                        className={`size-option ${selectedSize?.id === size.id ? 'selected' : ''}`}
                        onClick={() => setSelectedSize(size)}
                        role="radio"
                        aria-checked={selectedSize?.id === size.id}
                      >
                        <span className="size-name">{size.name}</span>
                        <span className="size-servings">{size.servings}</span>
                        {size.priceModifier > 0 && (
                          <span className="size-price">+${size.priceModifier.toFixed(2)}</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Customizations */}
              {product.customizations.map((customization) => (
                <div key={customization.id} className="option-section">
                  <label className="option-label">
                    <span className="label-text">{customization.name}:</span>
                    <span className="selected-value">
                      {selectedCustomizations[customization.id]?.name}
                    </span>
                  </label>
                  <select
                    className="customization-select"
                    value={selectedCustomizations[customization.id]?.id || ''}
                    onChange={(e) => {
                      const option = customization.options.find(opt => opt.id === e.target.value);
                      if (option) {
                        setSelectedCustomizations({
                          ...selectedCustomizations,
                          [customization.id]: option
                        });
                      }
                    }}
                    aria-label={`Select ${customization.name}`}
                  >
                    {customization.options.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.name}
                        {option.priceModifier > 0 && ` (+$${option.priceModifier.toFixed(2)})`}
                      </option>
                    ))}
                  </select>
                </div>
              ))}

              {/* Quantity */}
              <div className="option-section">
                <label className="option-label" htmlFor="quantity">
                  <span className="label-text">Quantity:</span>
                </label>
                <div className="quantity-controls">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    aria-label="Decrease quantity"
                    className="quantity-btn"
                  >
                    −
                  </button>
                  <input
                    id="quantity"
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="quantity-input"
                    aria-label="Quantity"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                    className="quantity-btn"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <button
                onClick={addToCart}
                className="btn btn-primary add-to-cart-btn"
                disabled={!product.inStock}
              >
                {product.inStock ? '🛒 Add to Cart' : 'Out of Stock'}
              </button>

              {/* Ingredients */}
              <div className="ingredients-section">
                <h3>Ingredients</h3>
                <ul className="ingredients-list">
                  {product.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Toast Notification */}
        {showToast && (
          <div className="toast toast-success" role="alert">
            <strong>Added to cart!</strong> Your cake has been added to the shopping cart.
          </div>
        )}
      </main>
      <Footer />

      <style jsx>{`
        .product-detail {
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

        .product-layout {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
        }

        .product-gallery {
          position: sticky;
          top: 100px;
          height: fit-content;
        }

        .main-image {
          width: 100%;
          height: 500px;
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin-bottom: var(--spacing-md);
          box-shadow: var(--shadow-lg);
        }

        .main-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumbnail-list {
          display: flex;
          gap: var(--spacing-sm);
        }

        .thumbnail {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-sm);
          overflow: hidden;
          border: 2px solid transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
          background: none;
        }

        .thumbnail:hover {
          border-color: var(--color-primary);
        }

        .thumbnail.active {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-md);
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .product-details {
          background: white;
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .category-badge {
          display: inline-block;
          background: var(--color-accent);
          color: var(--color-primary);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
          margin-bottom: var(--spacing-md);
        }

        .product-details h1 {
          font-size: 2.5rem;
          margin-bottom: var(--spacing-md);
        }

        .rating-section {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-lg);
        }

        .star.filled {
          color: #FFD700;
        }

        .star:not(.filled) {
          color: #E0E0E0;
        }

        .rating-text {
          color: var(--color-text-light);
          font-size: 0.9rem;
        }

        .description {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--color-text-light);
          margin-bottom: var(--spacing-xl);
        }

        .price-display {
          margin-bottom: var(--spacing-xl);
        }

        .price {
          font-size: 2.5rem;
          font-weight: 700;
          color: var(--color-primary);
          display: block;
        }

        .price-per-unit {
          font-size: 1rem;
          color: var(--color-text-light);
        }

        .option-section {
          margin-bottom: var(--spacing-lg);
        }

        .option-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-sm);
          font-weight: 600;
        }

        .label-text {
          color: var(--color-text-dark);
        }

        .selected-value {
          color: var(--color-primary);
          font-size: 0.9rem;
        }

        .size-options {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: var(--spacing-sm);
        }

        .size-option {
          padding: var(--spacing-md);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          background: white;
          cursor: pointer;
          transition: all 0.3s ease;
          text-align: left;
        }

        .size-option:hover {
          border-color: var(--color-primary);
          background: var(--color-cream);
        }

        .size-option.selected {
          border-color: var(--color-primary);
          background: var(--color-primary);
          color: white;
        }

        .size-name {
          display: block;
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .size-servings {
          display: block;
          font-size: 0.875rem;
          opacity: 0.8;
        }

        .size-price {
          display: block;
          font-size: 0.875rem;
          margin-top: 0.25rem;
          font-weight: 600;
        }

        .customization-select {
          width: 100%;
          padding: var(--spacing-sm);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 1rem;
          background: white;
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          width: fit-content;
        }

        .quantity-btn {
          width: 40px;
          height: 40px;
          border: 2px solid var(--color-primary);
          background: white;
          color: var(--color-primary);
          font-size: 1.5rem;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .quantity-btn:hover {
          background: var(--color-primary);
          color: white;
        }

        .quantity-input {
          width: 60px;
          height: 40px;
          text-align: center;
          border: 2px solid var(--color-border);
          border-radius: var(--radius-sm);
          font-size: 1rem;
          font-weight: 600;
        }

        .add-to-cart-btn {
          width: 100%;
          padding: var(--spacing-md);
          font-size: 1.125rem;
          margin-bottom: var(--spacing-xl);
        }

        .add-to-cart-btn:disabled {
          background: var(--color-border);
          cursor: not-allowed;
        }

        .ingredients-section {
          border-top: 1px solid var(--color-border);
          padding-top: var(--spacing-lg);
        }

        .ingredients-section h3 {
          margin-bottom: var(--spacing-md);
        }

        .ingredients-list {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-sm);
          list-style: none;
          padding: 0;
        }

        .ingredients-list li {
          background: var(--color-cream);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.9rem;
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

        @media (max-width: 968px) {
          .product-layout {
            grid-template-columns: 1fr;
          }

          .product-gallery {
            position: static;
          }

          .main-image {
            height: 400px;
          }

          .product-details h1 {
            font-size: 2rem;
          }

          .size-options {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
