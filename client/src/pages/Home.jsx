
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-page">

      <nav className="home-navbar">
        <Link to="/" className="brand">🌱 AgriConnect</Link>

        <div className="home-nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Marketplace</Link>
          <Link to="/farmer-dashboard">Farmer Dashboard</Link>
          <a href="#about">About</a>
          <a href="#how-it-works">How It Works</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <Link to="/login" className="login-link">Login</Link>
        </div>
      </nav>

      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">FARMERS AND BUYERS, TOGETHER</span>

          <h1>
            From Farm to Market,
            <span> Directly.</span>
          </h1>

          <p>
            AgriConnect connects farmers directly with buyers.
            Discover fresh agricultural products, get fair prices,
            and build better business relationships.
          </p>

          <div className="hero-buttons">
            <Link to="/register/farmer" className="primary-btn">
              Join as Farmer
            </Link>

            <Link to="/products" className="secondary-btn">
              Explore Products
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://www.vasudhaagribiotech.com/images/farmer-field.jpg"
            alt="Farmer standing in an agricultural field"
          />
        </div>
      </section>

      <section className="about-section" id="about">
        <span className="section-tag">ABOUT AGRICONNECT</span>
        <h2>Connecting Farmers and Buyers Directly</h2>
        <p>
          AgriConnect is a digital platform designed to bring farmers
          and buyers together in one place. Farmers can showcase their
          products, while buyers can discover agricultural products
          and contact farmers directly.
        </p>
      </section>

      <section className="role-section">
        <span className="section-tag">JOIN OUR PLATFORM</span>
        <h2>Who Are You?</h2>

        <div className="role-cards">
          <div className="role-card">
            <div className="role-icon">👨‍🌾</div>
            <h3>I'm a Farmer</h3>
            <p>
              List your agricultural products, display your prices,
              and connect directly with potential buyers.
            </p>
            <Link to="/register/farmer">Join as Farmer →</Link>
          </div>

          <div className="role-card">
            <div className="role-icon">🛒</div>
            <h3>I'm a Buyer</h3>
            <p>
              Explore fresh agricultural products, compare prices,
              and contact farmers directly.
            </p>
            <Link to="/products">Explore Products →</Link>
          </div>
        </div>
      </section>

      <section className="works-section" id="how-it-works">
        <span className="section-tag">SIMPLE PROCESS</span>
        <h2>How AgriConnect Works</h2>

        <div className="works-cards">
          <div className="work-card">
            <span>01</span>
            <h3>Register</h3>
            <p>Farmers and buyers create their accounts.</p>
          </div>

          <div className="work-card">
            <span>02</span>
            <h3>Discover Products</h3>
            <p>Farmers list products and buyers explore them.</p>
          </div>

          <div className="work-card">
            <span>03</span>
            <h3>Connect Directly</h3>
            <p>Buyers contact farmers to discuss purchases.</p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <h2>Growing Together with AgriConnect</h2>
        <p>Let's build a stronger connection between farmers and buyers.</p>
        <a href="mailto:agriconnect@example.com">Contact Us</a>
      </section>

      <footer className="home-footer">
        <h3>🌱 AgriConnect</h3>
        <p>Connecting Farmers and Buyers Directly.</p>
        <small>© 2026 AgriConnect. All rights reserved.</small>
      </footer>

    </div>
  );
}

export default Home;
