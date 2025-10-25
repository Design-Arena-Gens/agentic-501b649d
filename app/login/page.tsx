'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('auth-token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.href = '/';
      } else {
        setError(data.error || 'Login failed');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="login-page">
        <div className="container">
          <div className="login-container">
            <div className="login-card">
              <h1>Welcome Back</h1>
              <p className="subtitle">Sign in to your account</p>

              {error && (
                <div className="error-message" role="alert">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="login-form">
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    aria-required="true"
                    placeholder="your@email.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <input
                    type="password"
                    id="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    aria-required="true"
                    placeholder="••••••••"
                  />
                </div>

                <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>

              <div className="login-footer">
                <p>Don't have an account? <Link href="/register">Create one</Link></p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: var(--spacing-xl) 0;
        }

        .login-container {
          max-width: 500px;
          margin: 0 auto;
        }

        .login-card {
          background: white;
          padding: var(--spacing-2xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }

        .login-card h1 {
          text-align: center;
          margin-bottom: var(--spacing-sm);
        }

        .subtitle {
          text-align: center;
          color: var(--color-text-light);
          margin-bottom: var(--spacing-xl);
        }

        .error-message {
          background: var(--color-error);
          color: white;
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          margin-bottom: var(--spacing-lg);
          text-align: center;
        }

        .login-form {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-lg);
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group label {
          font-weight: 600;
          margin-bottom: var(--spacing-xs);
          color: var(--color-text-dark);
        }

        .form-group input {
          padding: var(--spacing-md);
          border: 2px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: 1rem;
        }

        .form-group input:focus {
          border-color: var(--color-primary);
          outline: none;
        }

        .login-btn {
          width: 100%;
          padding: var(--spacing-md);
          font-size: 1.125rem;
          margin-top: var(--spacing-md);
        }

        .login-btn:disabled {
          background: var(--color-border);
          cursor: not-allowed;
        }

        .login-footer {
          margin-top: var(--spacing-xl);
          text-align: center;
          padding-top: var(--spacing-lg);
          border-top: 1px solid var(--color-border);
        }

        .login-footer p {
          color: var(--color-text-light);
        }

        .login-footer a {
          color: var(--color-primary);
          font-weight: 600;
        }
      `}</style>
    </>
  );
}
