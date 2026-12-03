import '../App.css'
import './About.css'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (
    <div className="website">
      <Navbar />

      <section className="about-hero">
        <p className="section-subtitle">OUR STORY</p>
        <h1>More Than Dining, <span>An Experience</span></h1>
        <p>
          Discover the passion, inspiration and artistry
          behind Saffron & Stone.
        </p>
      </section>
        <section className="story-section">
  <div className="story-image">
    <img
      src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900"
      alt="Elegant restaurant interior"
    />
  </div>

  <div className="story-content">
    <p className="section-subtitle">THE STORY BEHIND OUR NAME</p>
    <h2>A Passion for <span>Exceptional Dining</span></h2>

    <p>
      At Saffron & Stone, we believe dining is more than
      enjoying a meal. It is about bringing people together,
      celebrating flavours and creating unforgettable moments.
    </p>

    <p>
      Inspired by a love for fine ingredients, thoughtful
      hospitality and beautiful surroundings, we aim to make
      every visit a special experience.
    </p>
  </div>
</section>
<section className="experience-section">
  <div className="experience-heading">
    <p className="section-subtitle">WHY CHOOSE US</p>
    <h2>The Art of <span>Fine Dining</span></h2>
    <p>
      Every detail is thoughtfully designed to make
      your dining experience memorable.
    </p>
  </div>

  <div className="experience-grid">

    <div className="experience-card">
      <span>01</span>
      <h3>Exceptional Flavours</h3>
      <p>
        Carefully selected ingredients and creative
        recipes come together in every dish.
      </p>
    </div>

    <div className="experience-card">
      <span>02</span>
      <h3>Elegant Ambience</h3>
      <p>
        A warm and sophisticated atmosphere for
        memorable moments.
      </p>
    </div>

    <div className="experience-card">
      <span>03</span>
      <h3>Thoughtful Hospitality</h3>
      <p>
        Attentive service and genuine hospitality
        make every visit special.
      </p>
    </div>

  </div>
</section>
<section className="about-reservation">
  <p className="section-subtitle">YOUR TABLE AWAITS</p>

  <h2>Make Every Moment <span>Special</span></h2>

  <p>
    Join us for an unforgettable dining experience
    at Saffron & Stone.
  </p>

  <Link to="/reservations" className="gold-btn">
    RESERVE YOUR TABLE
  </Link>
</section>
<Footer />
    </div>
  )
}

export default About