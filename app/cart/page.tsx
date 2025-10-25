'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CartItem } from '@/lib/types';

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<{ code: string; amount: number } | null>(null);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = () => {
    const cart = localStorage.getItem('cart');
    if (cart) {
      setCartItems(JSON.parse(cart));
    }
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    
    const updatedItems = cartItems.map(item =>
      item.id === itemId
        ? { ...item, quantity: newQuantity, totalPrice: (item.totalPrice / item.quantity) * newQuantity }
        : item
    );
    
    setCartItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
  };

  const removeItem = (itemId: string) => {
    const updatedItems = cartItems.filter(item => item.id !== itemId);
    setCartItems(updatedItems);
    localStorage.setItem('cart', JSON.stringify(updatedItems));
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const applyDiscountCode = () => {
    const code = discountCode.toUpperCase();
    const discountCodes: { [key: string]: { type: 'percentage' | 'fixed'; value: number } } = {
      'WELCOME10': { type: 'percentage', value: 10 },
      'SAVE20': { type: 'fixed', value: 20 }
    };

    if (discountCodes[code]) {
      const discount = discountCodes[code];
      const subtotal = calculateSubtotal();
      const amount = discount.type === 'percentage'
        ? (subtotal * discount.value) / 100
        : discount.value;
      
      setAppliedDiscount({ code, amount });
    } else {
      alert('Invalid discount code');
    }
  };

  const calculateSubtotal = (): number => {
    return cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const calculateTotal = (): number => {
    const subtotal = calculateSubtotal();
    const discount = appliedDiscount?.amount || 0;
    return subtotal - discount;
  };

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <main className="empty-cart">
          <div className="container">
            <div className="empty-cart-content">
              <div className="empty-icon">🛒</div>
              <h1>Your Cart is Empty</h1>
              <p>Looks like you haven't added any delicious cakes yet!</p>
              <Link href="/products" className="btn btn-primary">
                Browse Cakes
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="cart-page">
        <div className="container">
          <h1>Shopping Cart</h1>
          
          <div className="cart-layout">
            <div className="cart-items">
              {cartItems.map((item) => (
                <article key={item.id} className="cart-item">
                  <div className="item-image">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      width="150"
                      height="150"
                    />
                  </div>
                  
                  <div className="item-details">
                    <Link href={`/products/${item.product.slug}`} className="item-name">
                      {item.product.name}
                    </Link>
                    <p className="item-category">{item.product.category}</p>
                    
                    <div className="item-options">
                      <span>Size: {item.selectedSize.name}</span>
                      {Object.values(item.selectedCustomizations).map((custom, idx) => (
                        <span key={idx}>{custom.name}</span>
                      ))}
                    </div>
                  </div>

                  <div className="item-quantity">
                    <label htmlFor={`quantity-${item.id}`} className="sr-only">
                      Quantity for {item.product.name}
                    </label>
                    <div className="quantity-controls">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <input
                        id={`quantity-${item.id}`}
                        type="number"
                        value={item.quantity}
                        onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                        min="1"
                      />
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="item-price">
                    <span className="price" aria-label={`Total price: $${item.totalPrice.toFixed(2)}`}>
                      ${item.totalPrice.toFixed(2)}
                    </span>
                    {item.quantity > 1 && (
                      <span className="price-per-unit">
                        ${(item.totalPrice / item.quantity).toFixed(2)} each
                      </span>
                    )}
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.product.name} from cart`}
                  >
                    ✕
                  </button>
                </article>
              ))}
            </div>

            <aside className="cart-summary" role="complementary" aria-label="Order summary">
              <h2>Order Summary</h2>
              
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>${calculateSubtotal().toFixed(2)}</span>
              </div>

              {appliedDiscount && (
                <div className="summary-row discount">
                  <span>Discount ({appliedDiscount.code}):</span>
                  <span>-${appliedDiscount.amount.toFixed(2)}</span>
                </div>
              )}

              <div className="discount-section">
                <label htmlFor="discount-code" className="discount-label">
                  Have a discount code?
                </label>
                <div className="discount-input-group">
                  <input
                    id="discount-code"
                    type="text"
                    placeholder="Enter code"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    aria-label="Discount code"
                  />
                  <button
                    onClick={applyDiscountCode}
                    className="btn btn-secondary"
                    disabled={!discountCode}
                  >
                    Apply
                  </button>
                </div>
                <p className="discount-hint">
                  Try: WELCOME10 or SAVE20
                </p>
              </div>

              <div className="summary-total">
                <span>Total:</span>
                <span className="total-amount" aria-label={`Total: $${calculateTotal().toFixed(2)}`}>
                  ${calculateTotal().toFixed(2)}
                </span>
              </div>

              <Link href="/checkout" className="btn btn-primary checkout-btn">
                Proceed to Checkout
              </Link>

              <Link href="/products" className="continue-shopping">
                ← Continue Shopping
              </Link>
            </aside>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .cart-page {
          min-height: 100vh;
          padding: var(--spacing-xl) 0;
        }

        .cart-page h1 {
          margin-bottom: var(--spacing-xl);
        }

        .cart-layout {
          display: grid;
          grid-template-columns: 1fr 400px;
          gap: var(--spacing-xl);
        }

        .cart-items {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }

        .cart-item {
          display: grid;
          grid-template-columns: 150px 1fr auto auto auto;
          gap: var(--spacing-lg);
          align-items: center;
          background: white;
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          position: relative;
        }

        .item-image {
          width: 150px;
          height: 150px;
          border-radius: var(--radius-md);
          overflow: hidden;
        }

        .item-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .item-details {
          flex: 1;
        }

        .item-name {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--color-text-dark);
          display: block;
          margin-bottom: var(--spacing-xs);
        }

        .item-name:hover {
          color: var(--color-primary);
        }

        .item-category {
          color: var(--color-primary);
          font-size: 0.875rem;
          margin-bottom: var(--spacing-sm);
        }

        .item-options {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-xs);
        }

        .item-options span {
          background: var(--color-cream);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
        }

        .quantity-controls {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          padding: 0.25rem;
        }

        .quantity-controls button {
          width: 32px;
          height: 32px;
          border: none;
          background: var(--color-cream);
          border-radius: var(--radius-sm);
          font-size: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease;
        }

        .quantity-controls button:hover {
          background: var(--color-primary);
          color: white;
        }

        .quantity-controls input {
          width: 50px;
          text-align: center;
          border: none;
          font-weight: 600;
          padding: 0;
        }

        .item-price {
          text-align: right;
        }

        .price {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary);
        }

        .price-per-unit {
          display: block;
          font-size: 0.875rem;
          color: var(--color-text-light);
          margin-top: 0.25rem;
        }

        .remove-btn {
          position: absolute;
          top: var(--spacing-sm);
          right: var(--spacing-sm);
          width: 32px;
          height: 32px;
          border: none;
          background: var(--color-error);
          color: white;
          border-radius: 50%;
          font-size: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .remove-btn:hover {
          transform: scale(1.1);
        }

        .cart-summary {
          position: sticky;
          top: 100px;
          height: fit-content;
          background: white;
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .cart-summary h2 {
          font-size: 1.5rem;
          margin-bottom: var(--spacing-lg);
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: var(--spacing-sm) 0;
          font-size: 1rem;
        }

        .summary-row.discount {
          color: var(--color-success);
          font-weight: 600;
        }

        .discount-section {
          margin: var(--spacing-lg) 0;
          padding: var(--spacing-lg) 0;
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
        }

        .discount-label {
          display: block;
          font-weight: 600;
          margin-bottom: var(--spacing-sm);
        }

        .discount-input-group {
          display: flex;
          gap: var(--spacing-xs);
        }

        .discount-input-group input {
          flex: 1;
        }

        .discount-input-group button {
          padding: var(--spacing-sm) var(--spacing-md);
        }

        .discount-hint {
          font-size: 0.875rem;
          color: var(--color-text-light);
          margin-top: var(--spacing-xs);
        }

        .summary-total {
          display: flex;
          justify-content: space-between;
          padding: var(--spacing-lg) 0;
          font-size: 1.25rem;
          font-weight: 700;
          border-top: 2px solid var(--color-border);
        }

        .total-amount {
          color: var(--color-primary);
          font-size: 2rem;
        }

        .checkout-btn {
          width: 100%;
          padding: var(--spacing-md);
          font-size: 1.125rem;
          margin-bottom: var(--spacing-md);
        }

        .continue-shopping {
          display: block;
          text-align: center;
          color: var(--color-primary);
          font-weight: 500;
        }

        .empty-cart {
          min-height: 60vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .empty-cart-content {
          text-align: center;
          max-width: 500px;
        }

        .empty-icon {
          font-size: 5rem;
          margin-bottom: var(--spacing-lg);
        }

        .empty-cart h1 {
          margin-bottom: var(--spacing-md);
        }

        .empty-cart p {
          font-size: 1.125rem;
          color: var(--color-text-light);
          margin-bottom: var(--spacing-xl);
        }

        @media (max-width: 968px) {
          .cart-layout {
            grid-template-columns: 1fr;
          }

          .cart-summary {
            position: static;
          }

          .cart-item {
            grid-template-columns: 100px 1fr;
            grid-template-areas:
              "image details"
              "image quantity"
              "image price";
            gap: var(--spacing-sm);
          }

          .item-image {
            grid-area: image;
            width: 100px;
            height: 100px;
          }

          .item-details {
            grid-area: details;
          }

          .item-quantity {
            grid-area: quantity;
          }

          .item-price {
            grid-area: price;
            text-align: left;
          }
        }
      `}</style>
    </>
  );
}
