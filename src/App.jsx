
import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Menu from './pages/Menu'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Reservations from './pages/Reservations'
import Contact from './pages/Contact'
import Messages from './pages/Messages'
import Bookings from './pages/Bookings'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={
          
            <div className="website">
            <Navbar />
      

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-subtitle">
            AN EXTRAORDINARY DINING EXPERIENCE
          </p>

          <h1>
            Where Taste Meets <span>Elegance</span>
          </h1>

          <p className="hero-description">
            Discover exceptional flavours, exquisite ingredients
            and unforgettable moments at Saffron & Stone.
          </p>

          <div className="hero-buttons">
            <Link to="/menu" className="gold-btn">
              EXPLORE OUR MENU
            </Link>

            <a href="#reservation" className="outline-btn">
              BOOK A TABLE
            </a>
          </div>
        </div>
      </section>
      {/* About Section */}
      <section className="about-section" id="about">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
            alt="Luxury fine dining experience"
          />
        </div>

    <div className="about-content">

      <p className="section-subtitle">
        OUR STORY
      </p>

      <h2>
        A Passion for <span>Exceptional Dining</span>
      </h2>

      <p className="about-description">
        At Saffron & Stone, we believe dining is more than
        just a meal. It is an experience crafted with passion,
        inspired by tradition and elevated with exceptional
        flavours.
      </p>

      <p className="about-description">
        Every dish tells a story, every detail reflects our
        dedication, and every visit creates a memorable moment.
      </p>

      <a href="#about" className="gold-btn">
        DISCOVER OUR STORY
      </a>

    </div>

      </section>

      
      {/* Signature Dishes Section */}
      <section className="dishes-section" id="special-dishes">

        <div className="dishes-heading">
          <p className="section-subtitle">A TASTE OF EXCELLENCE</p>

          <h2>
            Our Signature <span>Dishes</span>
          </h2>

          <p>
            Discover our chef's selection of exceptional flavours,
            crafted with passion and the finest ingredients.
          </p>
        </div>

        <div className="dishes-container">

          <div className="dish-card">
            <div className="dish-image">
              <img
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700"
                alt="Gourmet grilled dish"
              />
            </div>
            <div className="dish-info">
              <h3>Grilled Perfection</h3>
              <p>A delicious selection of expertly grilled flavours.</p>
              <span className="dish-price">AED28</span>
            </div>
          </div>

          <div className="dish-card">
            <div className="dish-image">
              <img
                src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700"
                alt="Fresh gourmet pasta"
              />
            </div>
            <div className="dish-info">
              <h3>Signature Pasta</h3>
              <p>Rich flavours and fresh ingredients in every bite.</p>
              <span className="dish-price">AED24</span>
            </div>
          </div>

          <div className="dish-card">
            <div className="dish-image">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?w=700"
                alt="Fresh gourmet salad"
              />
            </div>
            <div className="dish-info">
              <h3>Garden Delight</h3>
              <p>A fresh and colourful creation made with care.</p>
              <span className="dish-price">AED18</span>
            </div>
          </div>

        </div>

      </section>

      {/* Reservation Section */}
      <section className="reservation-section" id="reservation">

        <p className="section-subtitle">YOUR TABLE AWAITS</p>

        <h2>
          Make Your Evening <span>Special</span>
        </h2>

        <p>
          Join us for an unforgettable dining experience.
          Reserve your table and let us take care of the rest.
        </p>

        <a href="#contact" className="gold-btn">
          RESERVE YOUR TABLE
        </a>

      </section>

      {/* Gallery Section */}
      <section className="gallery-section" id="gallery">

        <div className="gallery-heading">
          <p className="section-subtitle">A GLIMPSE OF OUR WORLD</p>

          <h2>
            The Art of <span>Dining</span>
          </h2>

          <p>
            Explore the flavours, atmosphere and beautiful moments
            that make every visit special.
          </p>
        </div>

        <div className="gallery-grid">

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
              alt="Elegant restaurant interior"
            />
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800"
              alt="Fine dining table setting"
            />
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
              alt="Fresh gourmet food"
            />
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=800"
              alt="Beautifully prepared dish"
            />
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800"
              alt="Restaurant dining atmosphere"
            />
          </div>

          <div className="gallery-item">
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800"
              alt="Restaurant dining experience"
            />
          </div>

        </div>

      </section>

      {/* Contact Section */}
      <section className="contact-section" id="contact">

        <div className="contact-heading">
          <p className="section-subtitle">GET IN TOUCH</p>
          <h2>We'd Love to <span>Welcome You</span></h2>
          <p>
            Have a question or planning a special evening?
            We'd be delighted to hear from you.
          </p>
        </div>

        <div className="contact-container">

          <div className="contact-info">

            <div className="contact-item">
              <h3>Our Location</h3>
              <p>Downtown Dubai, Dubai, UAE</p>
            </div>

            <div className="contact-item">
              <h3>Phone Number</h3>
              <p>+971 50 123 4567</p>
            </div>

            <div className="contact-item">
              <h3>Email Address</h3>
              <p>hello@saffronandstone.com</p>
            </div>

            <div className="contact-item">
              <h3>Opening Hours</h3>
              <p>Monday – Sunday</p>
              <p>12:00 PM – 11:00 PM</p>
            </div>

          </div>

          <div className="contact-message">
            <h3>Experience Something Special</h3>
            <p>
              From intimate dinners to special celebrations,
              we're here to make every moment memorable.
            </p>

            <a href="#reservation" className="gold-btn">
              BOOK YOUR TABLE
            </a>
          </div>

        </div>

      </section>

     
<Footer />
</div>
          
        } />

        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/reservations" element={<Reservations />} />
        <Route path="/bookings" element={<Bookings />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/messages" element={<Messages />} />
        

      </Routes>
    </BrowserRouter>
    
  )
}

export default App
