import { useState, useEffect } from 'react'
import '../App.css'

function Bookings() {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    const savedBookings = JSON.parse(
      localStorage.getItem('saffronBookings') || '[]'
    )

    setBookings(savedBookings)
  }, [])

  return (
    <div className="website">
      <section style={{ padding: '80px 10%', background: '#11100e', minHeight: '100vh' }}>

        <h1 style={{ color: '#c5a15a', marginBottom: '30px' }}>
          Reservation Dashboard
        </h1>

        <p style={{ color: '#bdb5a8', marginBottom: '30px' }}>
          Total Bookings: {bookings.length}
        </p>

        {bookings.length === 0 ? (
          <p style={{ color: '#f5f0e8' }}>
            No reservations found yet.
          </p>
        ) : (
          bookings.map((booking, index) => (
            <div key={index} style={{
              background: '#1b1915',
              padding: '25px',
              marginBottom: '20px',
              border: '1px solid rgba(197, 161, 90, 0.2)',
              color: '#f5f0e8'
            }}>
              <h3 style={{ color: '#c5a15a' }}>
                {booking.fullName}
              </h3>

              <p>Email: {booking.email}</p>
              <p>Phone: {booking.phone}</p>
              <p>Date: {booking.date}</p>
              <p>Time: {booking.time}</p>
              <p>Guests: {booking.guests}</p>
              <p>Special Requests: {booking.requests || 'None'}</p>
              <p>Submitted: {booking.submittedAt}</p>
            </div>
          ))
        )}

      </section>
    </div>
  )
}

export default Bookings