import '../App.css'
import './Gallery.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Gallery() {
  return (
    <div className="website">
      <Navbar />

      <section className="gallery-hero">
        <p className="section-subtitle">A VISUAL JOURNEY</p>
        <h1>Our <span>Gallery</span></h1>
        <p>
          A glimpse into the flavours, atmosphere and
          unforgettable moments at Saffron & Stone.
        </p>
      </section>

      <section className="gallery-content">
        <div className="gallery-heading">
          <p className="section-subtitle">MOMENTS WORTH SAVOURING</p>
          <h2>Explore Our <span>World</span></h2>
        </div>

        <div className="gallery-grid">
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900" alt="Fine dining table setting" />
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900" alt="Restaurant interior" />
          <img src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900" alt="Fresh food presentation" />
          <img src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=900" alt="Gourmet main course" />
          <img src="https://images.unsplash.com/photo-1551024506-0bccd828d307?w=900" alt="Delicious dessert" />
          <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=900" alt="Fresh seafood dish" />
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Gallery