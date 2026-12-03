import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-content">

        <div className="footer-brand">
          <h2>SAFFRON <span>&</span> STONE</h2>
          <p>FINE DINING EXPERIENCE</p>
          <p>
            Creating memorable moments through
            exceptional food and hospitality.
          </p>
        </div>

        <div className="footer-links">
          <h3>EXPLORE</h3>
          <Link to="/">Home</Link>
          <Link to="/about">Our Story</Link>
          <Link to="/menu">Menu</Link>
          <Link to="/gallery">Gallery</Link>
        </div>

        <div className="footer-contact">
          <h3>CONTACT</h3>
          <p>Downtown Dubai, UAE</p>
          <p>+971 50 123 4567</p>
          <p>hello@saffronandstone.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Saffron & Stone. All Rights Reserved.</p>
      </div>

    </footer>
  )
}

export default Footer