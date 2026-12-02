
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Products.css';
import { apiRequest } from '../api';

const productImages = {
  Vegetables: 'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=600',
  Fruits: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600',
  Grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600',
  Pulses: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=600',
  Other: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600',
};

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [message, setMessage] = useState('Loading products...');

  useEffect(() => {
    async function loadProducts() {
      try {
        const data = await apiRequest('/products');
        const list = Array.isArray(data) ? data : data.products || [];
        setProducts(list);
        setMessage(list.length ? '' : 'No products available yet.');
      } catch (error) {
        setMessage(error.message);
      }
    }

    loadProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const name = product.name || '';
    const location = product.location || '';

    const matchesSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      location.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="products-page">
      <nav className="products-navbar">
        <Link to="/" className="products-brand">AgriConnect</Link>

        <div className="products-nav-links">
          <Link to="/">Home</Link>
          <Link to="/buyer-dashboard">Buyer Dashboard</Link>
          <Link to="/farmer-dashboard">Farmer Dashboard</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="products-header">
        <span>FRESH FROM FARMERS</span>
        <h1>Explore Agricultural Products</h1>
        <p>Discover fresh products and connect directly with farmers.</p>
      </section>

      <section className="products-container">
        <div className="products-filters">
          <input
            type="text"
            placeholder="Search products or locations..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={e => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Vegetables">Vegetables</option>
            <option value="Fruits">Fruits</option>
            <option value="Grains">Grains</option>
            <option value="Pulses">Pulses</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <h2>Available Products</h2>

        {message && <p className="no-products">{message}</p>}

        <div className="products-grid">
          {filteredProducts.map(product => (
            <div className="product-card" key={product._id}>
              <img
                src={productImages[product.category] || productImages.Other}
                alt={product.name}
              />

              <div className="product-details">
                <span className="product-category">
                  {product.category}
                </span>

                <h3>{product.name}</h3>

                <p className="product-price">
                  ₹{product.price} / {product.unit || 'kg'}
                </p>

                <div className="farmer-details">
                  <p>Available: {product.quantity} {product.unit || 'kg'}</p>
                  <p>Farmer: {product.farmer?.name || 'Farmer'}</p>
                  <p>Location: {product.location}</p>
                </div>

                <Link
                  to={`/enquiry?productId=${product._id}&product=${encodeURIComponent(product.name)}`}
                >
                  Contact Farmer
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="products-footer">
        <h3>AgriConnect</h3>
        <p>Connecting Farmers and Buyers Directly.</p>
      </footer>
    </div>
  );
}

export default Products;
