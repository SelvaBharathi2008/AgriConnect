
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './BuyerDashboard.css';
import { apiRequest, getUser, logout } from '../api';

function BuyerDashboard() {
  const navigate = useNavigate();
  const user = getUser();
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('Loading products...');

  useEffect(() => {
    if (!localStorage.getItem('token') || user?.role !== 'buyer') {
      navigate('/login');
      return;
    }

    async function loadProducts() {
      try {
        const data = await apiRequest('/products');
        const list = Array.isArray(data) ? data : data.products || [];
        setProducts(list);
        setMessage('');
      } catch (error) {
        setMessage(error.message);
      }
    }

    loadProducts();
  }, []);

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="buyer-dashboard">
      <nav className="buyer-navbar">
        <Link to="/" className="buyer-brand">
          🌱 AgriConnect
        </Link>

        <div className="buyer-nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Marketplace</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <section className="buyer-welcome">
        <span>BUYER PANEL</span>
        <h1>Welcome, {user?.name || 'Buyer'}!</h1>
        <p>
          Discover fresh agricultural products and connect
          directly with farmers.
        </p>

        <Link to="/products" className="buyer-explore-button">
          Explore Marketplace →
        </Link>
      </section>

      <main className="buyer-dashboard-content">
        <section className="buyer-stats">
          <div className="buyer-stat-card">
            <h2>{products.length}</h2>
            <p>Farmer Listed Products</p>
          </div>

          <div className="buyer-stat-card">
            <h2>
              {new Set(products.map(product => product.category)).size}
            </h2>
            <p>Available Categories</p>
          </div>
        </section>

        <section className="buyer-products-section">
          <div className="buyer-section-heading">
            <div>
              <h2>Recently Listed Products</h2>
              <p>Products listed by farmers on AgriConnect.</p>
            </div>

            <Link to="/products">View All Products →</Link>
          </div>

          {message && <p>{message}</p>}

          {products.length > 0 ? (
            <div className="buyer-products-grid">
              {products.slice(-3).reverse().map(product => (
                <div className="buyer-product-card" key={product._id}>
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <p className="buyer-product-price">
                    ₹{product.price} / {product.unit || 'kg'}
                  </p>
                  <p>Quantity: {product.quantity} {product.unit || 'kg'}</p>
                  <p>Location: {product.location}</p>

                  <Link
                    to={`/enquiry?productId=${product._id}&product=${encodeURIComponent(product.name)}`}
                  >
                    Contact Farmer
                  </Link>
                </div>
              ))}
            </div>
          ) : (
            <div className="buyer-empty-state">
              <h3>No Farmer Products Yet</h3>
              <p>Products added by farmers will appear here.</p>
              <Link to="/products">Explore Marketplace</Link>
            </div>
          )}
        </section>

        <section className="buyer-quick-links">
          <h2>Quick Actions</h2>

          <div className="buyer-action-grid">
            <Link to="/products">
              <span>🛒</span>
              <h3>Browse Products</h3>
              <p>Discover agricultural products.</p>
            </Link>
          </div>
        </section>
      </main>

      <footer className="buyer-footer">
        <p>AgriConnect - Connecting Farmers and Buyers Directly.</p>
      </footer>
    </div>
  );
}

export default BuyerDashboard;
