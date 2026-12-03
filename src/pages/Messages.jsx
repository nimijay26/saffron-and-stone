
import { useState, useEffect } from 'react'
import '../App.css'

function Messages() {
  const [messages, setMessages] = useState([])

  useEffect(() => {
    const savedMessages = JSON.parse(
      localStorage.getItem('saffronMessages') || '[]'
    )

    setMessages(savedMessages)
  }, [])

  return (
    <div className="website">
      <section style={{
        padding: '80px 10%',
        background: '#11100e',
        minHeight: '100vh'
      }}>

        <h1 style={{
          color: '#c5a15a',
          marginBottom: '30px'
        }}>
          Contact Messages
        </h1>

        <p style={{
          color: '#bdb5a8',
          marginBottom: '30px'
        }}>
          Total Messages: {messages.length}
        </p>

        {messages.length === 0 ? (
          <p style={{ color: '#f5f0e8' }}>
            No messages found yet.
          </p>
        ) : (
          messages.map((item, index) => (
            <div key={index} style={{
              background: '#1b1915',
              padding: '25px',
              marginBottom: '20px',
              border: '1px solid rgba(197, 161, 90, 0.2)',
              color: '#f5f0e8'
            }}>

              <h3 style={{ color: '#c5a15a' }}>
                {item.name}
              </h3>

              <p>Email: {item.email}</p>
              <p>Subject: {item.subject}</p>
              <p>Message: {item.message}</p>
              <p>Submitted: {item.submittedAt}</p>

            </div>
          ))
        )}

      </section>
    </div>
  )
}

export default Messages
