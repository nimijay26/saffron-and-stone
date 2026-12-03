
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="navbar">

      <Link to="/" className="logo">
        SAFFRON <span>&</span> STONE
        <small>FINE DINING EXPERIENCE</small>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Our Story</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/gallery">Gallery</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <Link to="/reservations" className="reservation-btn">
        RESERVE A TABLE
      </Link>

    </header>
  )
}

export default Navbar
