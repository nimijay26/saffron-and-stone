import { useState } from 'react'
import '../App.css'
import './Contact.css'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Contact() {
    const [message, setMessage] = useState('')

function handleSubmit(event) {
  event.preventDefault()

  const form = event.currentTarget
  const formData = new FormData(form)

  const newMessage = {
    name: formData.get('name'),
    email: formData.get('email'),
    subject: formData.get('subject'),
    message: formData.get('message'),
    submittedAt: new Date().toLocaleString()
  }

  const existingMessages = JSON.parse(
    localStorage.getItem('saffronMessages') || '[]'
  )

  existingMessages.push(newMessage)

  localStorage.setItem(
    'saffronMessages',
    JSON.stringify(existingMessages)
  )

  setMessage('Your message has been sent successfully!')

  form.reset()
}
  return (
    <div className="website">
      <Navbar />

      <section className="contact-hero">
        <p className="section-subtitle">WE WOULD LOVE TO HEAR FROM YOU</p>
        <h1>Get In <span>Touch</span></h1>
        <p>
          Have a question or planning a special visit?
          We're here to help.
        </p>
      </section>

      <section className="contact-content">

        <div className="contact-heading">
          <p className="section-subtitle">CONTACT SAFFRON & STONE</p>
          <h2>Let's <span>Connect</span></h2>
        </div>

        <div className="contact-grid">

          <div className="contact-info">
            <h3>Visit Our Restaurant</h3>
            <p>Downtown Dubai, Dubai, UAE</p>

            <h3>Call Us</h3>
            <p>+971 50 123 4567</p>

            <h3>Email Us</h3>
            <p>hello@saffronandstone.com</p>

            <h3>Opening Hours</h3>
            <p>Monday – Sunday</p>
            <p>12:00 PM – 11:00 PM</p>
          </div>

          <div className="contact-form">

  <h3>Send Us a Message</h3>

  <form className="message-form" onSubmit={handleSubmit}>

    <div className="form-group">
      <label>Your Name</label>
      <input
        type="text"
        name="name"
        placeholder="Enter your name"
        required
      />
    </div>

    <div className="form-group">
      <label>Email Address</label>
      <input
        type="email"
        name="email"
        placeholder="Enter your email"
        required
      />
    </div>

    <div className="form-group">
      <label>Subject</label>
      <input
        type="text"
        name="subject"
        placeholder="What is your message about?"
        required
      />
    </div>

    <div className="form-group">
      <label>Your Message</label>
      <textarea
       name="message"
        rows="5"
        placeholder="Write your message here..."
        required
      ></textarea>
    </div>

    <button type="submit" className="contact-btn">
      SEND MESSAGE
    </button>
    {message && (
  <p className="success-message">{message}</p>
)}

  </form>

</div>

        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Contact