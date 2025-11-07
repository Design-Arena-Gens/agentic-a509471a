'use client'

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <div className="logo">LUXÉ</div>
            <nav className="nav">
              <a href="#products">Products</a>
              <a href="#about">About</a>
              <a href="#collections">Collections</a>
              <a href="#contact">Contact</a>
            </nav>
            <div className="nav-actions">
              <button className="nav-icon" aria-label="Search">🔍</button>
              <button className="nav-icon" aria-label="Cart">🛍️</button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Timeless Beauty</h1>
          <p className="hero-subtitle">
            Discover our curated collection of premium cosmetics designed for the modern woman
          </p>
          <button className="cta-button">Explore Collection</button>
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="featured">
        <div className="container">
          <h2 className="section-title">Featured</h2>
          <div className="products-grid">
            <div className="product-card">
              <div className="product-image">💄</div>
              <h3 className="product-name">Velvet Matte Lipstick</h3>
              <p className="product-price">$42</p>
            </div>
            <div className="product-card">
              <div className="product-image">✨</div>
              <h3 className="product-name">Luminous Foundation</h3>
              <p className="product-price">$58</p>
            </div>
            <div className="product-card">
              <div className="product-image">👁️</div>
              <h3 className="product-name">Signature Eye Palette</h3>
              <p className="product-price">$68</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="container">
          <div className="about-content">
            <h2 className="section-title">Our Philosophy</h2>
            <p className="about-text">
              At LUXÉ, we believe beauty is an art form. Every product is meticulously crafted
              using the finest ingredients, combining science and nature to enhance your natural radiance.
            </p>
            <p className="about-text">
              Our commitment to sustainability and cruelty-free practices ensures that beauty
              never comes at the expense of our planet or its inhabitants.
            </p>
          </div>
        </div>
      </section>

      {/* Collections */}
      <section id="collections" className="collection">
        <div className="container">
          <h2 className="section-title">Collections</h2>
          <div className="collection-grid">
            <div className="collection-item">
              <div style={{ fontSize: '120px' }}>💋</div>
              <div className="collection-overlay">
                <h3 className="collection-title">Lips</h3>
              </div>
            </div>
            <div className="collection-item">
              <div style={{ fontSize: '120px' }}>👀</div>
              <div className="collection-overlay">
                <h3 className="collection-title">Eyes</h3>
              </div>
            </div>
            <div className="collection-item">
              <div style={{ fontSize: '120px' }}>🧴</div>
              <div className="collection-overlay">
                <h3 className="collection-title">Skincare</h3>
              </div>
            </div>
            <div className="collection-item">
              <div style={{ fontSize: '120px' }}>💅</div>
              <div className="collection-overlay">
                <h3 className="collection-title">Nails</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container">
          <h2>Join Our Community</h2>
          <p>Subscribe to receive exclusive offers and beauty tips</p>
          <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="Your email address"
              className="newsletter-input"
              required
            />
            <button type="submit" className="newsletter-button">Subscribe</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Shop</h3>
              <div className="footer-links">
                <a href="#">New Arrivals</a>
                <a href="#">Best Sellers</a>
                <a href="#">Sale</a>
                <a href="#">Gift Sets</a>
              </div>
            </div>
            <div className="footer-section">
              <h3>About</h3>
              <div className="footer-links">
                <a href="#">Our Story</a>
                <a href="#">Sustainability</a>
                <a href="#">Careers</a>
                <a href="#">Press</a>
              </div>
            </div>
            <div className="footer-section">
              <h3>Support</h3>
              <div className="footer-links">
                <a href="#">Contact Us</a>
                <a href="#">Shipping</a>
                <a href="#">Returns</a>
                <a href="#">FAQ</a>
              </div>
            </div>
            <div className="footer-section">
              <h3>Follow Us</h3>
              <div className="footer-links">
                <a href="#">Instagram</a>
                <a href="#">Facebook</a>
                <a href="#">Pinterest</a>
                <a href="#">TikTok</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 LUXÉ Cosmetics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  )
}
