'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { CartItem } from '@/lib/types';

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [step, setStep] = useState(1);
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'USA'
  });
  const [paymentMethod, setPaymentMethod] = useState<'credit_card' | 'paypal'>('credit_card');
  const [orderComplete, setOrderComplete] = useState(false);

  useEffect(() => {
    const cart = localStorage.getItem('cart');
    if (cart) {
      setCartItems(JSON.parse(cart));
    }
  }, []);

  const calculateTotal = (): number => {
    return cartItems.reduce((sum, item) => sum + item.totalPrice, 0);
  };

  const handleSubmitShipping = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    // Process payment (mock)
    setOrderComplete(true);
    localStorage.removeItem('cart');
    window.dispatchEvent(new Event('cartUpdated'));
  };

  if (orderComplete) {
    return (
      <>
        <Navbar />
        <main className="checkout-page">
          <div className="container">
            <div className="success-container">
              <div className="success-icon">✓</div>
              <h1>Order Confirmed!</h1>
              <p>Thank you for your order. We've sent a confirmation email to {shippingInfo.email}</p>
              <p className="order-number">Order #: {Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
              <div className="success-actions">
                <a href="/products" className="btn btn-primary">Continue Shopping</a>
                <a href="/" className="btn btn-outline">Back to Home</a>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <main className="checkout-page">
          <div className="container">
            <div className="empty-message">
              <h1>Your cart is empty</h1>
              <a href="/products" className="btn btn-primary">Browse Cakes</a>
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
      <main className="checkout-page">
        <div className="container">
          <h1>Checkout</h1>

          <div className="checkout-layout">
            <div className="checkout-steps">
              <div className="progress-bar">
                <div className={`step ${step >= 1 ? 'active' : ''}`}>
                  <span className="step-number">1</span>
                  <span className="step-label">Shipping</span>
                </div>
                <div className={`step ${step >= 2 ? 'active' : ''}`}>
                  <span className="step-number">2</span>
                  <span className="step-label">Payment</span>
                </div>
                <div className={`step ${step >= 3 ? 'active' : ''}`}>
                  <span className="step-number">3</span>
                  <span className="step-label">Confirm</span>
                </div>
              </div>

              {step === 1 && (
                <form onSubmit={handleSubmitShipping} className="checkout-form">
                  <h2>Shipping Information</h2>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="firstName">First Name *</label>
                      <input
                        type="text"
                        id="firstName"
                        value={shippingInfo.firstName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName">Last Name *</label>
                      <input
                        type="text"
                        id="lastName"
                        value={shippingInfo.lastName}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        value={shippingInfo.email}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone *</label>
                      <input
                        type="tel"
                        id="phone"
                        value={shippingInfo.phone}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, phone: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="address">Street Address *</label>
                    <input
                      type="text"
                      id="address"
                      value={shippingInfo.address}
                      onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                      required
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="city">City *</label>
                      <input
                        type="text"
                        id="city"
                        value={shippingInfo.city}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="state">State *</label>
                      <input
                        type="text"
                        id="state"
                        value={shippingInfo.state}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, state: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="zipCode">ZIP Code *</label>
                      <input
                        type="text"
                        id="zipCode"
                        value={shippingInfo.zipCode}
                        onChange={(e) => setShippingInfo({ ...shippingInfo, zipCode: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary">Continue to Payment</button>
                </form>
              )}

              {step === 2 && (
                <form onSubmit={handleSubmitPayment} className="checkout-form">
                  <h2>Payment Method</h2>

                  <div className="payment-methods">
                    <label className={`payment-option ${paymentMethod === 'credit_card' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="payment"
                        value="credit_card"
                        checked={paymentMethod === 'credit_card'}
                        onChange={() => setPaymentMethod('credit_card')}
                      />
                      <span>💳 Credit Card</span>
                    </label>

                    <label className={`payment-option ${paymentMethod === 'paypal' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="payment"
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={() => setPaymentMethod('paypal')}
                      />
                      <span>🅿️ PayPal</span>
                    </label>
                  </div>

                  {paymentMethod === 'credit_card' && (
                    <div className="payment-form">
                      <div className="form-group">
                        <label htmlFor="cardNumber">Card Number</label>
                        <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" required />
                      </div>
                      <div className="form-row">
                        <div className="form-group">
                          <label htmlFor="expiry">Expiry Date</label>
                          <input type="text" id="expiry" placeholder="MM/YY" required />
                        </div>
                        <div className="form-group">
                          <label htmlFor="cvv">CVV</label>
                          <input type="text" id="cvv" placeholder="123" required />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="form-actions">
                    <button type="button" onClick={() => setStep(1)} className="btn btn-outline">
                      Back
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Place Order
                    </button>
                  </div>
                </form>
              )}
            </div>

            <aside className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-items">
                {cartItems.map((item) => (
                  <div key={item.id} className="summary-item">
                    <img src={item.product.images[0]} alt={item.product.name} />
                    <div className="item-info">
                      <h4>{item.product.name}</h4>
                      <p>Qty: {item.quantity}</p>
                    </div>
                    <span className="item-price">${item.totalPrice.toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="summary-totals">
                <div className="summary-row">
                  <span>Subtotal:</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span>Free</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .checkout-page {
          min-height: 100vh;
          padding: var(--spacing-xl) 0;
        }

        .checkout-page h1 {
          margin-bottom: var(--spacing-xl);
        }

        .checkout-layout {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: var(--spacing-xl);
        }

        .progress-bar {
          display: flex;
          justify-content: space-between;
          margin-bottom: var(--spacing-2xl);
          position: relative;
        }

        .progress-bar::before {
          content: '';
          position: absolute;
          top: 20px;
          left: 10%;
          right: 10%;
          height: 2px;
          background: var(--color-border);
          z-index: -1;
        }

        .step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-xs);
        }

        .step-number {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--color-border);
          color: var(--color-text-light);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          transition: all 0.3s ease;
        }

        .step.active .step-number {
          background: var(--color-primary);
          color: white;
        }

        .step-label {
          font-size: 0.875rem;
          color: var(--color-text-light);
        }

        .checkout-form {
          background: white;
          padding: var(--spacing-2xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .checkout-form h2 {
          margin-bottom: var(--spacing-xl);
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }

        .form-group {
          display: flex;
          flex-direction: column;
          margin-bottom: var(--spacing-lg);
        }

        .form-group label {
          font-weight: 600;
          margin-bottom: var(--spacing-xs);
        }

        .form-group input {
          padding: var(--spacing-md);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 1rem;
        }

        .payment-methods {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-xl);
        }

        .payment-option {
          padding: var(--spacing-lg);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }

        .payment-option:hover {
          border-color: var(--color-primary);
        }

        .payment-option.selected {
          border-color: var(--color-primary);
          background: var(--color-cream);
        }

        .payment-option input {
          width: auto;
        }

        .form-actions {
          display: flex;
          gap: var(--spacing-md);
          margin-top: var(--spacing-xl);
        }

        .form-actions button {
          flex: 1;
          padding: var(--spacing-md);
        }

        .order-summary {
          position: sticky;
          top: 100px;
          height: fit-content;
          background: white;
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
        }

        .order-summary h3 {
          margin-bottom: var(--spacing-lg);
        }

        .summary-items {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
          padding-bottom: var(--spacing-lg);
          border-bottom: 1px solid var(--color-border);
        }

        .summary-item {
          display: grid;
          grid-template-columns: 60px 1fr auto;
          gap: var(--spacing-sm);
          align-items: center;
        }

        .summary-item img {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .item-info h4 {
          font-size: 0.9rem;
          margin-bottom: 0.25rem;
        }

        .item-info p {
          font-size: 0.875rem;
          color: var(--color-text-light);
        }

        .item-price {
          font-weight: 600;
          color: var(--color-primary);
        }

        .summary-totals {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 1rem;
        }

        .summary-row.total {
          font-size: 1.5rem;
          font-weight: 700;
          padding-top: var(--spacing-md);
          border-top: 2px solid var(--color-border);
          margin-top: var(--spacing-md);
        }

        .success-container {
          text-align: center;
          padding: var(--spacing-2xl);
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          max-width: 600px;
          margin: 0 auto;
        }

        .success-icon {
          width: 100px;
          height: 100px;
          background: var(--color-success);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          margin: 0 auto var(--spacing-lg);
        }

        .order-number {
          font-weight: 600;
          color: var(--color-primary);
          margin: var(--spacing-lg) 0;
        }

        .success-actions {
          display: flex;
          gap: var(--spacing-md);
          justify-content: center;
          margin-top: var(--spacing-xl);
        }

        .empty-message {
          text-align: center;
          padding: var(--spacing-2xl);
        }

        @media (max-width: 968px) {
          .checkout-layout {
            grid-template-columns: 1fr;
          }

          .order-summary {
            position: static;
          }

          .payment-methods {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </>
  );
}
