
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './FarmerDashboard.css';
import { apiRequest, getUser, logout } from '../api';

function FarmerDashboard() {
  const navigate = useNavigate();
  const user = getUser();

  const [products, setProducts] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    category: 'Vegetables',
    price: '',
    quantity: '',
    location: '',
  });

  const [message, setMessage] = useState('Loading your products...');
  const [loading, setLoading] = useState(false);

  async function loadDashboard() {
    try {
      const [productData, enquiryData] = await Promise.all([
        apiRequest('/products/my-products'),
        apiRequest('/enquiries/farmer'),
      ]);

      setProducts(
        Array.isArray(productData)
          ? productData
          : productData.products || []
      );

      setEnquiries(
        Array.isArray(enquiryData)
          ? enquiryData
          : enquiryData.enquiries || []
      );

      setMessage('');
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    if (!localStorage.getItem('token') || user?.role !== 'farmer') {
      navigate('/login');
      return;
    }

    loadDashboard();
  }, []);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage('');

    if (
      !formData.name.trim() ||
      !formData.price ||
      !formData.quantity ||
      !formData.location.trim()
    ) {
      setMessage('Please fill in all fields.');
      return;
    }

    if (Number(formData.price) <= 0 || Number(formData.quantity) <= 0) {
      setMessage('Price and quantity must be greater than zero.');
      return;
    }

    try {
      setLoading(true);

      await apiRequest('/products', {
        method: 'POST',
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
          quantity: Number(formData.quantity),
          unit: 'kg',
        }),
      });

      setFormData({
        name: '',
        category: 'Vegetables',
        price: '',
        quantity: '',
        location: '',
      });

      setMessage('Product added successfully!');
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Are you sure you want to remove this product?')) {
      return;
    }

    try {
      await apiRequest(`/products/${id}`, {
        method: 'DELETE',
      });

      setMessage('Product removed successfully.');
      await loadDashboard();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleLogout() {
    logout();
    navigate('/login');
  }

  return (
    <div className="farmer-dashboard">
      <nav className="farmer-navbar">
        <Link to="/" className="farmer-brand">🌱 AgriConnect</Link>

        <div className="farmer-nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Marketplace</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <section className="farmer-welcome">
        <div>
          <span>FARMER PANEL</span>
          <h1>Welcome, {user?.name || 'Farmer'}!</h1>
          <p>Manage your agricultural products in one place.</p>
        </div>
      </section>

      <main className="farmer-dashboard-content">
        <div className="farmer-stats">
          <div className="farmer-stat-card">
            <h3>{products.length}</h3>
            <p>Total Products</p>
          </div>

          <div className="farmer-stat-card">
            <h3>
              {products.reduce(
                (total, product) => total + Number(product.quantity || 0),
                0
              )}
            </h3>
            <p>Total Quantity (kg)</p>
          </div>

          <div className="farmer-stat-card">
            <h3>{enquiries.length}</h3>
            <p>Buyer Enquiries</p>
          </div>
        </div>

        <section className="add-product-section">
          <h2>Add New Product</h2>
          <p>Enter your product details to list it on AgriConnect.</p>

          <form onSubmit={handleSubmit} className="add-product-form">
            <div className="farmer-form-group">
              <label>Product Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter product name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="farmer-form-group">
              <label>Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Vegetables">Vegetables</option>
                <option value="Fruits">Fruits</option>
                <option value="Grains">Grains</option>
                <option value="Pulses">Pulses</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="farmer-form-group">
              <label>Price (₹ per kg)</label>
              <input
                type="number"
                name="price"
                min="1"
                placeholder="Enter price"
                value={formData.price}
                onChange={handleChange}
              />
            </div>

            <div className="farmer-form-group">
              <label>Quantity (kg)</label>
              <input
                type="number"
                name="quantity"
                min="1"
                placeholder="Enter quantity"
                value={formData.quantity}
                onChange={handleChange}
              />
            </div>

            <div className="farmer-form-group">
              <label>Location</label>
              <input
                type="text"
                name="location"
                placeholder="Enter your location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            {message && (
              <p className="farmer-message" role="status">{message}</p>
            )}

            <button
              type="submit"
              className="add-product-button"
              disabled={loading}
            >
              {loading ? 'Adding...' : '+ Add Product'}
            </button>
          </form>
        </section>

        <section className="farmer-products-section">
          <h2>My Products</h2>

          <div className="farmer-products-grid">
            {products.length > 0 ? (
              products.map(product => (
                <div className="farmer-product-card" key={product._id}>
                  <span>{product.category}</span>
                  <h3>{product.name}</h3>
                  <p>Price: ₹{product.price} / {product.unit || 'kg'}</p>
                  <p>Quantity: {product.quantity} {product.unit || 'kg'}</p>
                  <p>Location: {product.location}</p>

                  <button
                    onClick={() => handleDelete(product._id)}
                    className="delete-product-button"
                  >
                    Remove Product
                  </button>
                </div>
              ))
            ) : (
              <p>{message || 'No products added yet.'}</p>
            )}
          </div>
        </section>

        <section className="farmer-products-section">
          <h2>Buyer Enquiries</h2>

          <div className="farmer-products-grid">
            {enquiries.length > 0 ? (
              enquiries.map(enquiry => (
                <div className="farmer-product-card" key={enquiry._id}>
                  <h3>{enquiry.product?.name || 'Product Enquiry'}</h3>
                  <p>Buyer: {enquiry.buyer?.name || enquiry.buyerName}</p>
                  <p>Email: {enquiry.buyer?.email || enquiry.email}</p>
                  <p>Phone: {enquiry.buyer?.phone || enquiry.phone}</p>
                  <p>Message: {enquiry.message}</p>
                </div>
              ))
            ) : (
              <p>No buyer enquiries received yet.</p>
            )}
          </div>
        </section>
      </main>

      <footer className="farmer-footer">
        <p>AgriConnect - Connecting Farmers and Buyers Directly.</p>
      </footer>
    </div>
  );
}

export default FarmerDashboard;
