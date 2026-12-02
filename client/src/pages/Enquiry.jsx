
import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import './Enquiry.css';
import { apiRequest, getUser } from '../api';

function Enquiry() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const productId = searchParams.get('productId') || '';
  const productName = searchParams.get('product') || '';

  const user = getUser();

  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('');

    if (!localStorage.getItem('token') || user?.role !== 'buyer') {
      setStatus('Please login with your buyer account to send an enquiry.');
      return;
    }

    if (!productId) {
      setStatus('Product information is missing. Please select a product again.');
      return;
    }

    if (!message.trim()) {
      setStatus('Please enter your message.');
      return;
    }

    try {
      setLoading(true);

      await apiRequest('/enquiries', {
        method: 'POST',
        body: JSON.stringify({
          productId,
          message: message.trim(),
        }),
      });

      setStatus('Your enquiry has been submitted successfully!');
      setMessage('');
    } catch (error) {
      setStatus(error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="enquiry-page">
      <nav className="enquiry-navbar">
        <Link to="/" className="enquiry-brand">
          🌱 AgriConnect
        </Link>

        <div>
          <Link to="/products">Marketplace</Link>
          <Link to="/buyer-dashboard">Dashboard</Link>
        </div>
      </nav>

      <main className="enquiry-container">
        <div className="enquiry-card">
          <span className="enquiry-tag">CONTACT FARMER</span>

          <h1>Product Enquiry</h1>

          <p className="enquiry-subtitle">
            Send your enquiry about an agricultural product.
          </p>

          <div className="enquiry-product">
            <strong>Product:</strong> {productName || 'General Enquiry'}
          </div>

          <p>
            Sending as: {user?.name || 'Buyer'} ({user?.email || ''})
          </p>

          <form onSubmit={handleSubmit}>
            <label>Your Message</label>

            <textarea
              name="message"
              placeholder="Write your enquiry here..."
              rows="5"
              value={message}
              onChange={e => setMessage(e.target.value)}
            />

            {status && (
              <p className="enquiry-status" role="status">
                {status}
              </p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? 'Submitting...' : 'Submit Enquiry'}
            </button>
          </form>

          <Link to="/products" className="enquiry-back">
            ← Back to Marketplace
          </Link>
        </div>
      </main>
    </div>
  );
}

export default Enquiry;
