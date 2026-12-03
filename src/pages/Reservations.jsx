import '../App.css'
import './Reservations.css'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Reservations() {
    const [message, setMessage] = useState('')

    function handleSubmit(event) {
  event.preventDefault()

  const formData = new FormData(event.currentTarget)

  const booking = {
    fullName: formData.get('fullName'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    date: formData.get('date'),
    time: formData.get('time'),
    guests: formData.get('guests'),
    requests: formData.get('requests'),
    submittedAt: new Date().toLocaleString()
  }

  const existingBookings = JSON.parse(
    localStorage.getItem('saffronBookings') || '[]'
  )

  existingBookings.push(booking)

  localStorage.setItem(
    'saffronBookings',
    JSON.stringify(existingBookings)
  )

  setMessage('Your reservation has been saved successfully!')

  event.currentTarget.reset()
}
  return (
    <div className="website">
      <Navbar />

      <section className="reservation-hero">
        <p className="section-subtitle">AN EXPERIENCE TO REMEMBER</p>
        <h1>Reserve Your <span>Table</span></h1>
        <p>
          Join us for an unforgettable dining experience
          at Saffron & Stone.
        </p>
      </section>

      <section className="reservation-content">
        <div className="reservation-heading">
          <p className="section-subtitle">WE LOOK FORWARD TO WELCOMING YOU</p>
          <h2>Book Your <span>Experience</span></h2>
        </div>

        <div className="reservation-form">

 <form className="booking-form" onSubmit={handleSubmit}>

    <div className="form-group">
      <label>Full Name</label>
      <input type="text"  name="fullName" placeholder="Enter your full name" required />
    </div>

    <div className="form-group">
      <label>Email Address</label>
      <input type="email" name="email" placeholder="Enter your email" required />
    </div>

    <div className="form-group">
      <label>Phone Number</label>
      <input type="tel" name="phone" placeholder="+971 50 000 0000" required />
    </div>

    <div className="form-row">

      <div className="form-group">
        <label>Reservation Date</label>
        <input type="date" name="date" required />
      </div>

      <div className="form-group">
        <label>Reservation Time</label>
        <input type="time" name="time" required />
      </div>

    </div>

    <div className="form-group">
      <label>Number of Guests</label>
      <select required defaultValue="" name="guests">
        <option value="" disabled>Select guests</option>
        <option value="1">1 Guest</option>
        <option value="2">2 Guests</option>
        <option value="3">3 Guests</option>
        <option value="4">4 Guests</option>
        <option value="5">5 Guests</option>
        <option value="6">6 Guests</option>
        <option value="7">7 Guests</option>
        <option value="8">8 Guests</option>
      </select>
    </div>

    <div className="form-group">
      <label>Special Requests (Optional)</label>
      <textarea
        rows="4" name="requests"
        placeholder="Any special requests?"
      ></textarea>
    </div>

    <button type="submit" className="booking-btn">
      REQUEST A RESERVATION
    </button>
    {message && <p className="success-message">{message}</p>}

  </form>

</div>
      </section>

      <Footer />
    </div>
  )
}

export default Reservations