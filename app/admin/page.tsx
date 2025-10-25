'use client';

import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Product } from '@/lib/types';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'users'>('products');
  const [products, setProducts] = useState<Product[]>([]);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Check if user is admin
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setIsAdmin(userData.role === 'admin');
    }
    
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  if (!isAdmin) {
    return (
      <>
        <Navbar />
        <main className="admin-page">
          <div className="container">
            <div className="access-denied">
              <h1>Access Denied</h1>
              <p>You need administrator privileges to access this page.</p>
              <a href="/" className="btn btn-primary">Back to Home</a>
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
      <main className="admin-page">
        <div className="container">
          <h1>Admin Dashboard</h1>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon">📦</div>
              <div className="stat-info">
                <h3>{products.length}</h3>
                <p>Total Products</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">🛒</div>
              <div className="stat-info">
                <h3>45</h3>
                <p>Orders Today</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">👥</div>
              <div className="stat-info">
                <h3>1,234</h3>
                <p>Total Customers</p>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon">💰</div>
              <div className="stat-info">
                <h3>$12,450</h3>
                <p>Revenue This Month</p>
              </div>
            </div>
          </div>

          <div className="admin-tabs">
            <button
              className={`tab-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              Products
            </button>
            <button
              className={`tab-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              Orders
            </button>
            <button
              className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              Users
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'products' && (
              <div className="products-table">
                <div className="table-header">
                  <h2>Products</h2>
                  <button className="btn btn-primary">Add New Product</button>
                </div>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Stock</th>
                        <th>Rating</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map((product) => (
                        <tr key={product.id}>
                          <td>
                            <img src={product.images[0]} alt={product.name} className="table-image" />
                          </td>
                          <td>{product.name}</td>
                          <td>{product.category}</td>
                          <td>${product.price.toFixed(2)}</td>
                          <td>
                            <span className={`status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
                              {product.inStock ? 'In Stock' : 'Out of Stock'}
                            </span>
                          </td>
                          <td>{product.rating} ⭐</td>
                          <td>
                            <div className="action-buttons">
                              <button className="btn-icon" aria-label="Edit product">✏️</button>
                              <button className="btn-icon" aria-label="Delete product">🗑️</button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="orders-table">
                <div className="table-header">
                  <h2>Recent Orders</h2>
                </div>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Date</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>#ORD-001</td>
                        <td>John Doe</td>
                        <td>2024-01-25</td>
                        <td>$125.99</td>
                        <td><span className="status pending">Pending</span></td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" aria-label="View order">👁️</button>
                            <button className="btn-icon" aria-label="Edit order">✏️</button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>#ORD-002</td>
                        <td>Jane Smith</td>
                        <td>2024-01-24</td>
                        <td>$89.50</td>
                        <td><span className="status processing">Processing</span></td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" aria-label="View order">👁️</button>
                            <button className="btn-icon" aria-label="Edit order">✏️</button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>#ORD-003</td>
                        <td>Bob Johnson</td>
                        <td>2024-01-23</td>
                        <td>$299.99</td>
                        <td><span className="status delivered">Delivered</span></td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" aria-label="View order">👁️</button>
                            <button className="btn-icon" aria-label="Edit order">✏️</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'users' && (
              <div className="users-table">
                <div className="table-header">
                  <h2>Users</h2>
                </div>
                <div className="table-container">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>
                        <th>Joined</th>
                        <th>Orders</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>John Doe</td>
                        <td>john@example.com</td>
                        <td><span className="role customer">Customer</span></td>
                        <td>2024-01-15</td>
                        <td>5</td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" aria-label="View user">👁️</button>
                            <button className="btn-icon" aria-label="Edit user">✏️</button>
                          </div>
                        </td>
                      </tr>
                      <tr>
                        <td>Admin User</td>
                        <td>admin@example.com</td>
                        <td><span className="role admin">Admin</span></td>
                        <td>2023-06-01</td>
                        <td>0</td>
                        <td>
                          <div className="action-buttons">
                            <button className="btn-icon" aria-label="View user">👁️</button>
                            <button className="btn-icon" aria-label="Edit user">✏️</button>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />

      <style jsx>{`
        .admin-page {
          min-height: 100vh;
          padding: var(--spacing-xl) 0;
          background: var(--color-cream);
        }

        .admin-page h1 {
          margin-bottom: var(--spacing-xl);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-2xl);
        }

        .stat-card {
          background: white;
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          display: flex;
          align-items: center;
          gap: var(--spacing-lg);
        }

        .stat-icon {
          font-size: 3rem;
        }

        .stat-info h3 {
          font-size: 2rem;
          margin-bottom: 0.25rem;
          color: var(--color-primary);
        }

        .stat-info p {
          color: var(--color-text-light);
        }

        .admin-tabs {
          display: flex;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-xl);
          border-bottom: 2px solid var(--color-border);
        }

        .tab-btn {
          padding: var(--spacing-md) var(--spacing-lg);
          background: none;
          border: none;
          font-size: 1rem;
          font-weight: 600;
          color: var(--color-text-light);
          border-bottom: 3px solid transparent;
          transition: all 0.3s ease;
        }

        .tab-btn:hover {
          color: var(--color-primary);
        }

        .tab-btn.active {
          color: var(--color-primary);
          border-bottom-color: var(--color-primary);
        }

        .tab-content {
          background: white;
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-lg);
        }

        .table-header h2 {
          margin: 0;
        }

        .table-container {
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
        }

        th {
          text-align: left;
          padding: var(--spacing-md);
          background: var(--color-cream);
          font-weight: 600;
          border-bottom: 2px solid var(--color-border);
        }

        td {
          padding: var(--spacing-md);
          border-bottom: 1px solid var(--color-border);
        }

        .table-image {
          width: 50px;
          height: 50px;
          object-fit: cover;
          border-radius: var(--radius-sm);
        }

        .status {
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .status.in-stock {
          background: var(--color-success);
          color: white;
        }

        .status.out-of-stock {
          background: var(--color-error);
          color: white;
        }

        .status.pending {
          background: #FFA500;
          color: white;
        }

        .status.processing {
          background: var(--color-secondary);
          color: white;
        }

        .status.delivered {
          background: var(--color-success);
          color: white;
        }

        .role {
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .role.customer {
          background: var(--color-secondary);
          color: white;
        }

        .role.admin {
          background: var(--color-primary);
          color: white;
        }

        .action-buttons {
          display: flex;
          gap: var(--spacing-xs);
        }

        .btn-icon {
          width: 32px;
          height: 32px;
          border: none;
          background: var(--color-cream);
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-icon:hover {
          background: var(--color-primary);
          transform: scale(1.1);
        }

        .access-denied {
          text-align: center;
          padding: var(--spacing-2xl);
          background: white;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
        }

        .access-denied h1 {
          margin-bottom: var(--spacing-md);
        }

        .access-denied p {
          margin-bottom: var(--spacing-xl);
          color: var(--color-text-light);
          font-size: 1.125rem;
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }

          table {
            font-size: 0.875rem;
          }

          th, td {
            padding: var(--spacing-sm);
          }
        }
      `}</style>
    </>
  );
}
